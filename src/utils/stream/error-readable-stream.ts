import { BaseError } from '@isdk/common-error'

export const RStreamErrCode = 600
export const ResponseRStreamErrCode = 601

/**
 * Upper bound on how many bytes of an error body are buffered to build the error
 * message. A failing upstream may return a huge HTML/JSON body; it must not end
 * up in memory, in a log line, or in an RPC payload.
 */
export const MAX_ERROR_BODY_BYTES = 2048

/**
 * How long to keep waiting for the *next* error-body chunk. A real HTTP error
 * body is finite, but a wedged connection must not delay (or swallow) the error:
 * once the grace window expires, whatever was received so far becomes the message.
 */
const ERROR_BODY_GRACE_MS = 250

/**
 * Error used to signal a failed stream, either from the stream itself or from a
 * non-OK HTTP response body turned into an errored `ReadableStream`.
 *
 * @param msg - The error message.
 * @param code - The business error code, defaults to {@link RStreamErrCode}.
 */
export class ReadableStreamError extends BaseError {
  constructor(msg: string, code: number = RStreamErrCode) {
    // `BaseError(message, code, name|props)`: the second argument is the error
    // code, not an HTTP status. The HTTP-ish status goes into the extra props.
    super(msg, code, { name: 'ReadableStreamError', status: 500 })
  }
}

/**
 * `reader.read()`, but treated as finished once {@link ERROR_BODY_GRACE_MS}
 * passes without a new chunk. The still-pending read is settled (as done) by the
 * `cancel()` the caller performs afterwards, so it cannot leak a rejection.
 */
function readWithGrace(reader: ReadableStreamDefaultReader<Uint8Array>) {
  return new Promise<{ done: boolean, value?: Uint8Array }>((resolve, reject) => {
    const timer = setTimeout(() => resolve({ done: true }), ERROR_BODY_GRACE_MS)
    reader.read().then(
      (result) => {
        clearTimeout(timer)
        resolve(result)
      },
      (error) => {
        clearTimeout(timer)
        reject(error)
      },
    )
  })
}

/**
 * Reads at most {@link MAX_ERROR_BODY_BYTES} of the body, decoding incrementally
 * so that a multi-byte character split across chunks survives, and reports
 * whether the text had to be cut short.
 */
async function readErrorText(reader: ReadableStreamDefaultReader<Uint8Array>) {
  const decoder = new TextDecoder()
  const parts: string[] = []
  let bytes = 0
  let truncated = false

  for (;;) {
    const { done, value } = await readWithGrace(reader)
    if (done) {
      break
    }
    if (!value) {
      continue
    }

    const remaining = MAX_ERROR_BODY_BYTES - bytes
    if (value.byteLength > remaining) {
      parts.push(decoder.decode(value.subarray(0, Math.max(remaining, 0)), { stream: true }))
      truncated = true
      break
    }

    bytes += value.byteLength
    parts.push(decoder.decode(value, { stream: true }))
  }

  // flush any trailing incomplete sequence
  parts.push(decoder.decode())
  return { text: parts.join(''), truncated }
}

/**
 * Returns a `ReadableStream` that immediately errors with a
 * {@link ReadableStreamError} carrying the beginning of the given body.
 *
 * The source body is always cancelled and unlocked, so a non-OK response does
 * not leave an unread (and therefore still-open) connection behind. An empty
 * body errors too instead of leaving the returned stream forever pending.
 *
 * @param body - The (usually error-text) response body, if any.
 * @returns A `ReadableStream` whose first read rejects.
 */
export function getResponseErrorReadableStream(
  body?: ReadableStream<Uint8Array> | null,
): ReadableStream<any> {
  if (!body) {
    return new ReadableStream({
      start(controller) {
        controller.error(
          new ReadableStreamError('Response error: No response body', ResponseRStreamErrCode),
        )
      },
    })
  }

  return new ReadableStream({
    async start(controller) {
      const reader = body.getReader()
      try {
        const { text, truncated } = await readErrorText(reader)
        controller.error(
          new ReadableStreamError(
            `Response error: ${(text.trim() || 'Empty response body')}${truncated ? '…' : ''}`,
            ResponseRStreamErrCode,
          ),
        )
      } catch (error) {
        controller.error(error)
      } finally {
        // cancel() releases the underlying connection; Node does not release the
        // reader lock on cancel, so releaseLock() must follow to avoid leaving
        // the response body locked forever.
        await reader.cancel().catch(() => {})
        try {
          reader.releaseLock()
        } catch {
          // already released
        }
      }
    },
  })
}
