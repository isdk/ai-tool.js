import { isWebStream } from './is-web-stream'

describe('isWebStream', () => {
  test('accepts web readable and writable streams', () => {
    expect(isWebStream(new ReadableStream())).toBe(true)
    expect(isWebStream(new WritableStream())).toBe(true)
  })

  test('rejects non-stream values', () => {
    for (const value of [null, undefined, 'stream', {}, [1, 2], new TextDecoderStream()]) {
      expect(isWebStream(value)).toBe(false)
    }
  })

  test('rejects Node.js core streams (documented limitation)', async () => {
    const { Readable } = await import('node:stream')

    // `instanceof` only recognises the *same realm's* web stream classes, which is
    // why `AIStream` has a separate async-iterable branch for core streams.
    expect(isWebStream(Readable.from(['a']))).toBe(false)
  })
})
