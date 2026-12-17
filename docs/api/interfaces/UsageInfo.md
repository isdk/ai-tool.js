[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / UsageInfo

# Interface: UsageInfo

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/chat.ts:24](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/chat.ts#L24)

What a provider says one call cost.

`promptTokens` is the size of the prompt that call sent, `completionTokens` the size of what the
model made. Both are counted by the tokenizer of the model that answered, which is why they are the
only token counts in this data worth measuring the next prompt from: a count made with another
tokenizer is an estimate, and an estimate has to say so.

## Indexable

> \[`key`: `string`\]: `any`

metrics a provider names itself, e.g. the engine's own cumulative counters

## Properties

### completionTokens?

> `optional` **completionTokens?**: `number`

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/chat.ts:26](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/chat.ts#L26)

***

### promptTokens?

> `optional` **promptTokens?**: `number`

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/chat.ts:25](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/chat.ts#L25)

***

### totalTokens?

> `optional` **totalTokens?**: `number`

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/chat.ts:27](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/chat.ts#L27)
