[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / ResponseErrorStreamOptions

# Interface: ResponseErrorStreamOptions

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/stream/error-readable-stream.ts:35](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/stream/error-readable-stream.ts#L35)

Tuning knobs for [getResponseErrorReadableStream](../functions/getResponseErrorReadableStream.md).

## Properties

### buildError?

> `optional` **buildError?**: (`text`) => `Error` \| `undefined`

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/stream/error-readable-stream.ts:56](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/stream/error-readable-stream.ts#L56)

Builds the error that should fail the stream from the collected body text.
Returning nothing keeps the usual [ReadableStreamError](../classes/ReadableStreamError.md).

#### Parameters

##### text

`string`

#### Returns

`Error` \| `undefined`

***

### idleWaitMs?

> `optional` **idleWaitMs?**: `number`

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/stream/error-readable-stream.ts:51](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/stream/error-readable-stream.ts#L51)

How long to wait for another chunk when the text so far is complete.
`0` stops as soon as the source is not already delivering the next chunk.

#### Default Value

[ERROR\_BODY\_IDLE\_WAIT\_MS](../variables/ERROR_BODY_IDLE_WAIT_MS.md)

***

### maxBytes?

> `optional` **maxBytes?**: `number`

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/stream/error-readable-stream.ts:40](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/stream/error-readable-stream.ts#L40)

How much of the body may be buffered for the message.

#### Default Value

[MAX\_ERROR\_BODY\_BYTES](../variables/MAX_ERROR_BODY_BYTES.md)

***

### tailWaitMs?

> `optional` **tailWaitMs?**: `number`

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/stream/error-readable-stream.ts:45](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/stream/error-readable-stream.ts#L45)

Grace period for finishing a half-received character. `0` never waits.

#### Default Value

[ERROR\_BODY\_TAIL\_WAIT\_MS](../variables/ERROR_BODY_TAIL_WAIT_MS.md)
