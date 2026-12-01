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
    const payload = new TextEncoder().encode('参')
    let index = -1
    for (let i = 0; i + payload.length <= bytes.length; i++) {
      if (bytes.subarray(i, i + payload.length).every((byte, k) => byte === payload[k])) {
        index = i
        break
      }
    }
    const cut = index + 1 // cut inside the 3-byte sequence of `参`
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
