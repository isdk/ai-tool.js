import { vi } from 'vitest'
import {
  getResponseErrorReadableStream,
  MAX_ERROR_BODY_BYTES,
  ReadableStreamError,
  ResponseRStreamErrCode,
  RStreamErrCode,
} from './error-readable-stream'

function bodyOf(...chunks: string[]): ReadableStream<Uint8Array> {
  const encoder = new TextEncoder()
  return new ReadableStream<Uint8Array>({
    start(controller) {
      for (const chunk of chunks) {
        controller.enqueue(encoder.encode(chunk))
      }
      controller.close()
    },
  })
}

/** A body that dribbles bytes out, optionally staying open. */
function delayedBody(
  parts: { bytes: Uint8Array, delayMs: number }[],
  closeAfterLast = true,
): ReadableStream<Uint8Array> {
  return new ReadableStream<Uint8Array>({
    start(controller) {
      void (async () => {
        for (const part of parts) {
          if (part.delayMs) {
            await new Promise(resolve => setTimeout(resolve, part.delayMs))
          }
          try {
            // the consumer may have cancelled (and released) us already
            controller.enqueue(part.bytes)
          } catch {
            return
          }
        }
        if (closeAfterLast) {
          try {
            controller.close()
          } catch {
            // already closed or cancelled
          }
        }
      })()
    },
  })
}

function byteIndexOf(haystack: Uint8Array, needle: Uint8Array): number {
  for (let i = 0; i + needle.length <= haystack.length; i++) {
    if (haystack.subarray(i, i + needle.length).every((byte, k) => byte === needle[k])) {
      return i
    }
  }
  return -1
}

async function errorOf(stream: ReadableStream<unknown>): Promise<unknown> {
  return stream.pipeTo(new WritableStream()).then(
    () => undefined,
    (error: unknown) => error,
  )
}

describe('ReadableStreamError', () => {
  test('falls back to the package default business code', () => {
    expect(new ReadableStreamError('boom').code).toBe(RStreamErrCode)
  })

  test('keeps the code given by the caller', () => {
    const error = new ReadableStreamError('boom', ResponseRStreamErrCode)
    expect(error.code).toBe(ResponseRStreamErrCode)
    expect(error).toBeInstanceOf(Error)
  })
})

describe('getResponseErrorReadableStream', () => {
  test('errors the stream with the decoded response body', async () => {
    const error = (await errorOf(getResponseErrorReadableStream(bodyOf('bad gateway')))) as ReadableStreamError

    expect(error).toBeInstanceOf(ReadableStreamError)
    expect(error.message).toContain('bad gateway')
    expect(error.code).toBe(ResponseRStreamErrCode)
  })

  test('errors instead of hanging forever when the body is empty', async () => {
    const error = (await errorOf(getResponseErrorReadableStream(bodyOf()))) as ReadableStreamError

    expect(error).toBeInstanceOf(ReadableStreamError)
    expect(error.code).toBe(ResponseRStreamErrCode)
  })

  test('errors when the response has no body at all', async () => {
    const error = (await errorOf(getResponseErrorReadableStream(null))) as ReadableStreamError

    expect(error).toBeInstanceOf(ReadableStreamError)
    expect(error.message).toContain('No response body')
  })

  test('joins error text spread over several chunks', async () => {
    const body = bodyOf('{"error":', '"bad request"}')

    const error = (await errorOf(getResponseErrorReadableStream(body))) as ReadableStreamError

    expect(error.message).toBe('Response error: {"error":"bad request"}')
  })

  test('does not corrupt a multi-byte character split across chunks', async () => {
    const bytes = new TextEncoder().encode('参数非法')
    const cut = byteIndexOf(bytes, new TextEncoder().encode('参')) + 1 // inside `参`
    const body = new ReadableStream<Uint8Array>({
      start(controller) {
        controller.enqueue(bytes.slice(0, cut))
        controller.enqueue(bytes.slice(cut))
        controller.close()
      },
    })

    const error = (await errorOf(getResponseErrorReadableStream(body))) as ReadableStreamError

    expect(error.message).toBe('Response error: 参数非法')
  })

  test('caps the error text so a huge error body is not buffered in full', async () => {
    const huge = `${'x'.repeat(5000)} end`
    const encoder = new TextEncoder()
    const chunks: Uint8Array[] = []
    for (let i = 0; i < huge.length; i += 512) {
      chunks.push(encoder.encode(huge.slice(i, i + 512)))
    }
    const body = new ReadableStream<Uint8Array>({
      start(controller) {
        for (const chunk of chunks) {
          controller.enqueue(chunk)
        }
        controller.close()
      },
    })

    const error = (await errorOf(getResponseErrorReadableStream(body))) as ReadableStreamError

    expect(error.message.length).toBeLessThanOrEqual(MAX_ERROR_BODY_BYTES + 'Response error: '.length + 10)
    expect(error.message).toContain('…')
    expect(error.message).not.toContain(' end')
  })

  test('propagates a failure of the source body itself', async () => {
    const body = new ReadableStream<Uint8Array>({
      start(controller) {
        controller.error(new Error('connection reset'))
      },
    })

    const error = (await errorOf(getResponseErrorReadableStream(body))) as Error

    expect(error).toBeInstanceOf(Error)
    expect(error.message).toBe('connection reset')
  })

  test('waits for the rest of a character that arrives shortly after', async () => {
    const bytes = new TextEncoder().encode('参数非法')
    const cut = byteIndexOf(bytes, new TextEncoder().encode('参')) + 1 // inside `参`
    const body = delayedBody([
      { bytes: bytes.slice(0, cut), delayMs: 0 },
      { bytes: bytes.slice(cut), delayMs: 50 },
    ])

    const error = (await errorOf(getResponseErrorReadableStream(body))) as ReadableStreamError

    expect(error.message).toBe('Response error: 参数非法')
  })

  test('accepts a cut-off character that never completes', async () => {
    const bytes = new TextEncoder().encode('参数非')
    const cut = byteIndexOf(bytes, new TextEncoder().encode('非')) + 2 // mid `非`
    const body = delayedBody([{ bytes: bytes.slice(0, cut), delayMs: 0 }], false)

    const startedAt = Date.now()
    const error = (await errorOf(getResponseErrorReadableStream(body))) as ReadableStreamError
    const elapsed = Date.now() - startedAt

    expect(error.message).toContain('参数')
    expect(error.message).toContain('\ufffd') // the half-received character
    // it did wait for the tail (250ms window), but not for much longer
    expect(elapsed).toBeGreaterThanOrEqual(200)
    expect(elapsed).toBeLessThan(1500)
  })

  test('does not wait on an idle connection when the text is already complete', async () => {
    const body = delayedBody([{ bytes: new TextEncoder().encode('bad gateway'), delayMs: 0 }], false)

    const startedAt = Date.now()
    const error = (await errorOf(getResponseErrorReadableStream(body))) as ReadableStreamError
    const elapsed = Date.now() - startedAt

    expect(error.message).toBe('Response error: bad gateway')
    expect(elapsed).toBeLessThan(150)
  })

  test('idleWaitMs lets a slow second chunk make it into the message', async () => {
    const encoder = new TextEncoder()
    const slowBody = () => delayedBody([
      { bytes: encoder.encode('upstream said:'), delayMs: 0 },
      { bytes: encoder.encode(' rate limited'), delayMs: 60 },
    ])

    const impatient = (await errorOf(getResponseErrorReadableStream(slowBody()))) as ReadableStreamError
    const patient = (await errorOf(
      getResponseErrorReadableStream(slowBody(), { idleWaitMs: 500 }),
    )) as ReadableStreamError

    // the default 25ms window gives up on the chunk that is still in flight ...
    expect(impatient.message).toBe('Response error: upstream said:')
    // ... a patient caller gets the whole thing
    expect(patient.message).toBe('Response error: upstream said: rate limited')
  })

  test('tailWaitMs bounds how long a half-received character is chased', async () => {
    const bytes = new TextEncoder().encode('参数非')
    const cut = byteIndexOf(bytes, new TextEncoder().encode('非')) + 2 // mid `非`
    const body = delayedBody([{ bytes: bytes.slice(0, cut), delayMs: 0 }], false)

    const startedAt = Date.now()
    const error = (await errorOf(
      getResponseErrorReadableStream(body, { tailWaitMs: 50 }),
    )) as ReadableStreamError
    const elapsed = Date.now() - startedAt

    expect(error.message).toContain('\ufffd')
    expect(elapsed).toBeLessThan(150)
  })

  test('maxBytes bounds the buffered error body independently of the default', async () => {
    const body = bodyOf('y'.repeat(500))

    const error = (await errorOf(
      getResponseErrorReadableStream(body, { maxBytes: 64 }),
    )) as ReadableStreamError

    expect(error.message).toBe(`Response error: ${'y'.repeat(64)}…`)
  })

  test('ignores a nonsensical maxBytes instead of blowing up', async () => {
    const body = bodyOf('bad gateway')

    const error = (await errorOf(
      getResponseErrorReadableStream(body, { maxBytes: 0, idleWaitMs: -1, tailWaitMs: Number.NaN }),
    )) as ReadableStreamError

    expect(error).toBeInstanceOf(ReadableStreamError)
    expect(error.message).toBe('Response error: bad gateway')
  })

  test('cancels and unlocks the underlying body so the connection is released', async () => {
    const cancel = vi.fn()
    let markCancelled: () => void
    const cancelled = new Promise<void>(resolve => { markCancelled = resolve })
    const encoder = new TextEncoder()
    // intentionally left open after the first chunk
    const body = new ReadableStream<Uint8Array>({
      start(controller) {
        controller.enqueue(encoder.encode('nope'))
      },
      cancel() {
        cancel()
        markCancelled()
      },
    })

    await errorOf(getResponseErrorReadableStream(body))
    await cancelled

    expect(cancel).toHaveBeenCalledTimes(1)
    expect(body.locked).toBe(false)
  })
})

describe('buildError', () => {
  test('lets the caller name the error a body answers with', async () => {
    const body = bodyOf('request (4390 tokens) exceeds the available context size (4096 tokens)')

    const error = (await errorOf(getResponseErrorReadableStream(body, {
      buildError: (text) => {
        if (/exceeds the available context size/i.test(text)) {
          return new Error(`overflow: ${text}`)
        }
      },
    }))) as Error

    expect(error.message).toBe('overflow: request (4390 tokens) exceeds the available context size (4096 tokens)')
  })

  test('keeps the usual ReadableStreamError when buildError answers nothing', async () => {
    const body = bodyOf('{"error":"bad request"}')

    const error = (await errorOf(getResponseErrorReadableStream(body, {
      buildError: () => undefined,
    }))) as ReadableStreamError

    expect(error).toBeInstanceOf(ReadableStreamError)
    expect(error.message).toBe('Response error: {"error":"bad request"}')
  })

  test('sees the same capped text the default error would carry', async () => {
    const huge = `request (1 tokens) exceeds the available context size ${'x'.repeat(5000)}`
    let seen = ''

    await errorOf(getResponseErrorReadableStream(bodyOf(huge), {
      maxBytes: 128,
      buildError: (text) => {
        seen = text
      },
    }))

    expect(seen.length).toBeLessThanOrEqual(128)
  })
})
