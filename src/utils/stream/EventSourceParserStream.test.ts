import { EventSourceParserStream } from './EventSourceParserStream'

async function parse(chunks: string[], options?: ConstructorParameters<typeof EventSourceParserStream>[0]) {
  const source = new ReadableStream<string>({
    start(controller) {
      for (const chunk of chunks) {
        controller.enqueue(chunk)
      }
      controller.close()
    },
  })

  const reader = source.pipeThrough(new EventSourceParserStream(options)).getReader()
  const results: unknown[] = []
  for (;;) {
    const { done, value } = await reader.read()
    if (done) {
      break
    }
    results.push(value)
  }
  return results
}

describe('EventSourceParserStream', () => {
  test('is the same class the upstream package exports', async () => {
    const { EventSourceParserStream: Upstream } = await import('eventsource-parser/stream')

    expect(EventSourceParserStream).toBe(Upstream)
  })

  test('parses a string stream into EventSourceMessages', async () => {
    expect(await parse(['event: token\n', 'data: hel', 'lo\n\n'])).toEqual([
      { event: 'token', data: 'hello' },
    ])
  })

  test('keeps parsing after a recoverable parse error by default', async () => {
    expect(await parse(['data: ok\n\n', 'unknown: field\n\n', 'data: still-ok\n\n'])).toEqual([
      { data: 'ok' },
      { data: 'still-ok' },
    ])
  })

  test('errors the stream when onError is "terminate"', async () => {
    const source = new ReadableStream<string>({
      start(controller) {
        controller.enqueue('unknown: field\n\n')
        controller.close()
      },
    })

    await expect(
      source.pipeThrough(new EventSourceParserStream({ onError: 'terminate' })).pipeTo(new WritableStream()),
    ).rejects.toThrow(/unknown/i)
  })
})
