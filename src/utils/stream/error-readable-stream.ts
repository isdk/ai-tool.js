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
 * How long to wait for the *rest* of the current chunk when the collected bytes
 * end with an unfinished UTF-8 sequence — the server is mid-character, so the
 * next bytes matter and a short wait buys a readable message. If it does not
 * arrive, the cut-off character is simply left as U+FFFD.
 *
 * Overridable per call via {@link ResponseErrorStreamOptions.tailWaitMs}.
 */
export const ERROR_BODY_TAIL_WAIT_MS = 250

/**
 * How long to wait for another chunk when the text collected so far is already
 * complete. Nothing is missing, so a stalled connection should not delay the
 * error: give the source a moment to flush and then move on. Callers that expect
 * slow, chunked error bodies (or want the full text at all costs) can raise it
 * via {@link ResponseErrorStreamOptions.idleWaitMs}.
 */
export const ERROR_BODY_IDLE_WAIT_MS = 25

/**
 * Tuning knobs for {@link getResponseErrorReadableStream}.
 */
export interface ResponseErrorStreamOptions {
  /**
   * How much of the body may be buffered for the message.
   * @defaultValue {@link MAX_ERROR_BODY_BYTES}
   */
  maxBytes?: number
  /**
   * Grace period for finishing a half-received character. `0` never waits.
   * @defaultValue {@link ERROR_BODY_TAIL_WAIT_MS}
   */
  tailWaitMs?: number
  /**
   * How long to wait for another chunk when the text so far is complete.
   * `0` stops as soon as the source is not already delivering the next chunk.
   * @defaultValue {@link ERROR_BODY_IDLE_WAIT_MS}
   */
  idleWaitMs?: number
  /**
   * Builds the error that should fail the stream from the collected body text.
   * Returning nothing keeps the usual {@link ReadableStreamError}.
   */
  buildError?: (text: string) => Error | undefined
}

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
 * True when the first `size` bytes of `buf` end inside a multi-byte UTF-8
 * sequence, i.e. the last character is only half received.
 */
function hasIncompleteTail(buf: Uint8Array, size: number): boolean {
  for (let i = 1; i <= 3 && i <= size; i++) {
    const byte = buf[size - i]
    if ((byte & 0xc0) === 0x80) {
      continue // continuation byte, keep looking back for the lead byte
    }
    const needed = byte < 0x80 ? 1 : byte < 0xe0 ? 2 : byte < 0xf0 ? 3 : 4
    return i < needed
  }
  // three continuation bytes in a row: the lead byte is missing
  return true
}

/**
 * `reader.read()`, but treated as finished once `waitMs` passes without a new
 * chunk. The still-pending read is settled (as done) by the `cancel()` the
 * caller performs afterwards, so it cannot leak a rejection.
 */
function readWithTimeout(reader: ReadableStreamDefaultReader<Uint8Array>, waitMs: number) {
  return new Promise<{ done: boolean, value?: Uint8Array }>((resolve, reject) => {
    const timer = setTimeout(() => resolve({ done: true }), waitMs)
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
 * A `0` wait means "do not wait", but a nonsensical value (negative, NaN, …) is
 * more likely a bug in the caller than an intent, so it falls back to the default.
 */
function toWaitMs(value: number | undefined, fallback: number): number {
  return typeof value === 'number' && Number.isFinite(value) && value >= 0 ? Math.floor(value) : fallback
}

function toMaxBytes(value: number | undefined, fallback: number): number {
  return typeof value === 'number' && Number.isFinite(value) && value > 0 ? Math.floor(value) : fallback
}

/**
 * Reads at most `maxBytes` of the body and reports whether the text had to be cut
 * short. Waiting is driven by what is missing: a half-received final character is
 * worth a short wait, an idle connection is not.
 */
async function readErrorText(
  reader: ReadableStreamDefaultReader<Uint8Array>,
  { maxBytes, tailWaitMs, idleWaitMs }: Required<Omit<ResponseErrorStreamOptions, 'buildError'>>,
) {
  const buf = new Uint8Array(maxBytes)
  let size = 0
  let truncated = false

  for (;;) {
    const { done, value } = await readWithTimeout(
      reader,
      hasIncompleteTail(buf, size) ? tailWaitMs : idleWaitMs,
    )
    if (done) {
      break
    }
    if (!value?.byteLength) {
      continue
    }

    const room = maxBytes - size
    if (value.byteLength > room) {
      if (room > 0) {
        buf.set(value.subarray(0, room), size)
        size += room
      }
      truncated = true
      break
    }

    buf.set(value, size)
    size += value.byteLength
  }

  // a half-received final character decodes to U+FFFD: accepted, that is the
  // best the wire gave us
  return { text: new TextDecoder().decode(buf.subarray(0, size)), truncated }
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
 * @param options - How much body to keep and how long to wait for the last bytes.
 * @returns A `ReadableStream` whose first read rejects.
 */
export function getResponseErrorReadableStream(
  body?: ReadableStream<Uint8Array> | null,
  options?: ResponseErrorStreamOptions,
): ReadableStream<any> {
  const settings = {
    maxBytes: toMaxBytes(options?.maxBytes, MAX_ERROR_BODY_BYTES),
    tailWaitMs: toWaitMs(options?.tailWaitMs, ERROR_BODY_TAIL_WAIT_MS),
    idleWaitMs: toWaitMs(options?.idleWaitMs, ERROR_BODY_IDLE_WAIT_MS),
  }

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
        const { text, truncated } = await readErrorText(reader, settings)
        const custom = options?.buildError?.(text.trim())
        if (custom) {
          controller.error(custom)
          return
        }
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
