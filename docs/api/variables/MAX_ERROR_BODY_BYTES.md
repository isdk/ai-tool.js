[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / MAX\_ERROR\_BODY\_BYTES

# Variable: MAX\_ERROR\_BODY\_BYTES

> `const` **MAX\_ERROR\_BODY\_BYTES**: `2048` = `2048`

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/stream/error-readable-stream.ts:11](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/stream/error-readable-stream.ts#L11)

Upper bound on how many bytes of an error body are buffered to build the error
message. A failing upstream may return a huge HTML/JSON body; it must not end
up in memory, in a log line, or in an RPC payload.
