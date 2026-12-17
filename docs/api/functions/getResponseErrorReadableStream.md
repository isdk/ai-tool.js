[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / getResponseErrorReadableStream

# Function: getResponseErrorReadableStream()

> **getResponseErrorReadableStream**(`body?`, `options?`): `ReadableStream`\<`any`\>

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/stream/error-readable-stream.ts:180](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/stream/error-readable-stream.ts#L180)

Returns a `ReadableStream` that immediately errors with a
[ReadableStreamError](../classes/ReadableStreamError.md) carrying the beginning of the given body.

The source body is always cancelled and unlocked, so a non-OK response does
not leave an unread (and therefore still-open) connection behind. An empty
body errors too instead of leaving the returned stream forever pending.

## Parameters

### body?

`ReadableStream`\<`Uint8Array`\<`ArrayBufferLike`\>\> \| `null`

The (usually error-text) response body, if any.

### options?

[`ResponseErrorStreamOptions`](../interfaces/ResponseErrorStreamOptions.md)

How much body to keep and how long to wait for the last bytes.

## Returns

`ReadableStream`\<`any`\>

A `ReadableStream` whose first read rejects.
