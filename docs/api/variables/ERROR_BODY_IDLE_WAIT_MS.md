[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / ERROR\_BODY\_IDLE\_WAIT\_MS

# Variable: ERROR\_BODY\_IDLE\_WAIT\_MS

> `const` **ERROR\_BODY\_IDLE\_WAIT\_MS**: `25` = `25`

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/stream/error-readable-stream.ts:30](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/stream/error-readable-stream.ts#L30)

How long to wait for another chunk when the text collected so far is already
complete. Nothing is missing, so a stalled connection should not delay the
error: give the source a moment to flush and then move on. Callers that expect
slow, chunked error bodies (or want the full text at all costs) can raise it
via [ResponseErrorStreamOptions.idleWaitMs](../interfaces/ResponseErrorStreamOptions.md#idlewaitms).
