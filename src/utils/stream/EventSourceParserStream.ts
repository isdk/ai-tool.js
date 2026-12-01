/**
 * Pass-through re-export of the SSE `TransformStream` provided by
 * `eventsource-parser/stream`.
 *
 * It used to be a copy of the upstream class "to avoid issues with the commonjs
 * build". That reason is gone: `eventsource-parser` ships
 * `eventsource-parser/stream` with both `import` and `require` conditions.
 * Keeping a vendored copy only created a second, drifting class identity
 * (`instanceof` checks and fixes no longer line up with the dependency).
 *
 * @deprecated Import directly from `eventsource-parser/stream` instead:
 * ```ts
 * import { EventSourceParserStream } from 'eventsource-parser/stream'
 * ```
 * This re-export only exists for backward compatibility and may be removed in a
 * future release. It is not reachable from the package entry point.
 *
 * @example
 * ```ts
 * const eventStream = response.body
 *   .pipeThrough(new TextDecoderStream())
 *   .pipeThrough(new EventSourceParserStream({ onError: 'terminate' }))
 * ```
 */
export { type StreamOptions, EventSourceParserStream } from 'eventsource-parser/stream'

/**
 * Pass-through re-export of the SSE parsing types provided by `eventsource-parser`.
 *
 * @deprecated Import directly from `eventsource-parser` instead:
 * ```ts
 * import { ParseError, type EventSourceMessage } from 'eventsource-parser'
 * ```
 * This re-export only exists for backward compatibility and may be removed in a future release.
 */
export { type ErrorType, ParseError, type EventSourceMessage } from 'eventsource-parser'
