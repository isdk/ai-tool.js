import * as streamApi from './index'

/**
 * The runtime surface `src/utils/index.ts` (and therefore the package entry) exposes.
 *
 * `EventSourceParserStream` is deliberately absent: SSE parsing lives in
 * `@isdk/tool-rpc` / `@isdk/tool-event` now, and the local module is only a
 * deprecated pass-through of `eventsource-parser/stream`. This test exists
 * because `iterable.ts` once sat in this folder, unimported and unexported,
 * pretending to be a polyfill nobody could reach.
 */
const PUBLIC_STREAM_API = [
  'AIStream',
  'createEmptyReadableStream',
  'createEventStreamTransformer',
  'ERROR_BODY_IDLE_WAIT_MS',
  'ERROR_BODY_TAIL_WAIT_MS',
  'getResponseErrorReadableStream',
  'isWebStream',
  'MAX_ERROR_BODY_BYTES',
  'readableFromAsyncIterable',
  'trimStartOfStreamHelper',
  'ReadableStreamError',
  'ResponseRStreamErrCode',
  'RStreamErrCode',
]

describe('stream entry point', () => {
  test('exposes exactly the intended public surface', () => {
    expect(Object.keys(streamApi).sort()).toEqual([...PUBLIC_STREAM_API].sort())
  })

  test('does not leak the deprecated eventsource-parser pass-throughs', () => {
    for (const name of ['EventSourceParserStream', 'ParseError', 'EventSourceMessage']) {
      expect(streamApi).not.toHaveProperty(name)
    }
  })
})
