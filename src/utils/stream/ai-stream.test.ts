import { vi } from 'vitest'
import {
  AIStream,
  createEventStreamTransformer,
  readableFromAsyncIterable,
  trimStartOfStreamHelper,
} from './ai-stream'
import { ReadableStreamError, ResponseRStreamErrCode } from './error-readable-stream'

const encoder = new TextEncoder()

function bytesOf(...chunks: string[]): ReadableStream<Uint8Array> {
  return new ReadableStream<Uint8Array>({
    start(controller) {
      for (const chunk of chunks) {
        controller.enqueue(encoder.encode(chunk))
      }
      controller.close()
    },
  })
}

/**
 * Drives a transformer without `pipeThrough`, so that `controller.terminate()`
 * (which destroys the writable side) does not surface as an unhandled rejection.
 */
async function collect(chunks: (string | Uint8Array)[], transformer: TransformStream<Uint8Array, unknown>) {
  const results: unknown[] = []
  const reader = transformer.readable.getReader()
  const writing = (async () => {
    const writer = transformer.writable.getWriter()
    try {
      for (const chunk of chunks) {
        await writer.write(typeof chunk === 'string' ? encoder.encode(chunk) : chunk)
      }
      await writer.close()
    } catch {
      // the writable side is already destroyed by terminate()
    }
  })()

  for (;;) {
    const { done, value } = await reader.read()
    if (done) {
      break
    }
    results.push(value)
  }

  await writing
  return results
}

async function readAll<T>(stream: ReadableStream<T>): Promise<T[]> {
  const results: T[] = []
  const reader = stream.getReader()
  for (;;) {
    const { done, value } = await reader.read()
    if (done) {
      break
    }
    results.push(value)
  }
  return results
}

describe('createEventStreamTransformer', () => {
  test('reassembles an SSE event split across chunk boundaries', async () => {
    const results = await collect(['data: hel', 'lo\n\n'], createEventStreamTransformer())

    expect(results).toEqual(['hello'])
  })

  test('decodes a multi-byte character split across chunk boundaries', async () => {
    const bytes = encoder.encode('data: 你好世界\n\n')
    const payload = encoder.encode('你')
    let index = -1
    for (let i = 0; i + payload.length <= bytes.length; i++) {
      if (bytes.subarray(i, i + payload.length).every((byte, k) => byte === payload[k])) {
        index = i
        break
      }
    }
    const cut = index + 1 // cut inside the 3-byte sequence of `你`
    const results = await collect([bytes.slice(0, cut), bytes.slice(cut)], createEventStreamTransformer())

    expect(results).toEqual(['你好世界'])
  })

  test('emits raw SSE data strings when no custom parser is given', async () => {
    const results = await collect(['data: hello\n\n', 'data: world\n\n'], createEventStreamTransformer())

    expect(results).toEqual(['hello', 'world'])
  })

  test('applies the custom parser and forwards the event name', async () => {
    const parser = vi.fn((data: string) => ({ content: data.toUpperCase() }))
    const results = await collect(['event: token\ndata: hi\n\n'], createEventStreamTransformer(parser))

    expect(results).toEqual([{ content: 'HI' }])
    expect(parser).toHaveBeenCalledWith('hi', { event: 'token' })
  })

  test('drops parser results that are void', async () => {
    const results = await collect(
      ['data: skip\n\n', 'data: keep\n\n'],
      createEventStreamTransformer(data => (data === 'skip' ? undefined : { content: data })),
    )

    expect(results).toEqual([{ content: 'keep' }])
  })

  test('terminates at [DONE] without emitting it', async () => {
    const results = await collect(
      ['data: a\n\n', 'data: [DONE]\n\n', 'data: never\n\n'],
      createEventStreamTransformer(),
    )

    expect(results).toEqual(['a'])
  })

  test('terminates at a `done` event (Replicate style)', async () => {
    const results = await collect(
      ['data: a\n\n', 'event: done\ndata: b\n\n'],
      createEventStreamTransformer(),
    )

    expect(results).toEqual(['a'])
  })
})

describe('AIStream', () => {
  test('turns an OK SSE response into AIResults', async () => {
    const response = new Response(bytesOf('data: {"content":"hi"}\n\n'), { status: 200 })
    const stream = AIStream<{ content: string }>(response, data => JSON.parse(data))

    expect(await readAll(stream)).toEqual([{ content: 'hi' }])
  })

  test('errors the stream for a non-OK response, carrying the response body', async () => {
    const response = new Response(bytesOf('rate limited'), { status: 429 })
    const error = await readAll(AIStream(response)).catch((e: unknown) => e as ReadableStreamError)

    expect(error).toBeInstanceOf(ReadableStreamError)
    expect((error as ReadableStreamError).message).toContain('rate limited')
    expect((error as ReadableStreamError).code).toBe(ResponseRStreamErrCode)
  })

  test('accepts a Node.js core stream body (an async iterable)', async () => {
    const { Readable } = await import('node:stream')
    const response = {
      ok: true,
      body: Readable.from([encoder.encode('data: a\n\n')]),
    } as unknown as Response

    expect(await readAll(AIStream(response))).toEqual(['a'])
  })

  test('yields nothing for a response without a body', async () => {
    const response = new Response(null, { status: 200 })

    expect(await readAll(AIStream(response))).toEqual([])
  })
})

describe('readableFromAsyncIterable', () => {
  test('errors the stream when the iterator throws', async () => {
    const source = (async function* () {
      yield 'a'
      throw new Error('producer failed')
    })()

    const reader = readableFromAsyncIterable(source).getReader()
    expect((await reader.read()).value).toBe('a')
    await expect(reader.read()).rejects.toThrow('producer failed')
  })

  test('streams every value of an async iterable', async () => {
    const source = (async function* () {
      yield 'a'
      yield 'b'
    })()

    expect(await readAll(readableFromAsyncIterable(source))).toEqual(['a', 'b'])
  })

  test('returns the underlying iterator when the stream is cancelled', async () => {
    let closed = false
    const source = (async function* () {
      try {
        yield 'a'
        yield 'b'
      } finally {
        closed = true
      }
    })()

    const reader = readableFromAsyncIterable(source).getReader()
    expect((await reader.read()).value).toBe('a')
    await reader.cancel('early exit')

    expect(closed).toBe(true)
  })
})

describe('trimStartOfStreamHelper', () => {
  test('trims only the first non-empty chunk', () => {
    const trimStart = trimStartOfStreamHelper()

    expect(trimStart('   text')).toBe('text')
    expect(trimStart('   text')).toBe('   text')
  })
})
