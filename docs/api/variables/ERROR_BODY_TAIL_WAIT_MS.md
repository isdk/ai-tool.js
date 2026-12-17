[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / ERROR\_BODY\_TAIL\_WAIT\_MS

# Variable: ERROR\_BODY\_TAIL\_WAIT\_MS

> `const` **ERROR\_BODY\_TAIL\_WAIT\_MS**: `250` = `250`

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/stream/error-readable-stream.ts:21](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/stream/error-readable-stream.ts#L21)

How long to wait for the *rest* of the current chunk when the collected bytes
end with an unfinished UTF-8 sequence — the server is mid-character, so the
next bytes matter and a short wait buys a readable message. If it does not
arrive, the cut-off character is simply left as U+FFFD.

Overridable per call via [ResponseErrorStreamOptions.tailWaitMs](../interfaces/ResponseErrorStreamOptions.md#tailwaitms).
