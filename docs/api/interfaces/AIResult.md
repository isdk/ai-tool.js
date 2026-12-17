[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / AIResult

# Interface: AIResult\<TValue, TOptions\>

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/chat.ts:32](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/chat.ts#L32)

## Type Parameters

### TValue

`TValue` = `any`

### TOptions

`TOptions` = `any`

## Indexable

> \[`name`: `string`\]: `any`

## Properties

### content?

> `optional` **content?**: `TValue`

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/chat.ts:36](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/chat.ts#L36)

The generated value.

***

### contextSize?

> `optional` **contextSize?**: `number`

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/chat.ts:53](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/chat.ts#L53)

The size of the context window the model ran this call in, when the provider knows it: what the
prompt had to fit into, not what it cost. An OpenAI-shaped answer carries no window, so a
provider that learned one from its server names it here - llama.cpp's `GET /props`, the size
the local engine's sequence was built with.

***

### finishReason?

> `optional` **finishReason?**: `"stop"` \| `"length"` \| `"content_filter"` \| `"tool_calls"` \| `"function_call"` \| `"abort"` \| `"error"` \| `"other"` \| `null`

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/chat.ts:41](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/chat.ts#L41)

The reason why the generation stopped.

***

### options?

> `optional` **options?**: `TOptions`

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/chat.ts:54](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/chat.ts#L54)

***

### stop?

> `optional` **stop?**: `boolean`

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/chat.ts:58](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/chat.ts#L58)

for stream mode

***

### taskId?

> `optional` **taskId?**: [`AsyncTaskId`](../type-aliases/AsyncTaskId.md)

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/chat.ts:59](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/chat.ts#L59)

***

### usage?

> `optional` **usage?**: [`UsageInfo`](UsageInfo.md)

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/chat.ts:46](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/chat.ts#L46)

What the call cost, in the tokens of the model that answered it. A provider that can measure a call
answers it here — never by writing it back into the options that asked for the call.
