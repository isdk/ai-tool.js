[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / AIChatMessageParamBase

# Interface: AIChatMessageParamBase

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/chat.ts:92](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/chat.ts#L92)

## Extended by

- [`AIChatSystemMessageParam`](AIChatSystemMessageParam.md)
- [`AIChatUserMessageParam`](AIChatUserMessageParam.md)
- [`AIChatAssistantMessageParam`](AIChatAssistantMessageParam.md)
- [`AIChatToolMessageParam`](AIChatToolMessageParam.md)

## Indexable

> \[`name`: `string`\]: `any`

## Properties

### \_omitted?

> `optional` **\_omitted?**: `boolean`

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/chat.ts:105](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/chat.ts#L105)

The record is folded away from the LLM projection. The archive keeps the row, so a folded record
stays readable back. Folded records are a prefix of the interaction view: see
`ai-tool-agent` `projectMessages`.

***

### \_summary?

> `optional` **\_summary?**: `string`

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/chat.ts:111](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/chat.ts#L111)

Marks a summary row: the row the folded records were summarized into. A summary row carries its
own id here and never carries `_omitted`, unless it has been folded into a newer summary; a
folded record carries the id of the summary that covers it.

***

### \_summaryFrom?

> `optional` **\_summaryFrom?**: `string`

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/chat.ts:118](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/chat.ts#L118)

The time range a summary row covers — the records it folded, not the moment it was made (a
summary's `createdAt` is its birth, same clock as its `mid`). The journal can derive this from
its `omittedMids[]`, but `appendLog` is an optional capability: the archive row stays
self-describing on its own.

***

### \_summaryTo?

> `optional` **\_summaryTo?**: `string`

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/chat.ts:119](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/chat.ts#L119)

***

### mid?

> `optional` **mid?**: `string`

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/chat.ts:99](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/chat.ts#L99)

The identity of an interaction record, stamped by the runtime when the message enters the
interaction view: `<scriptId>-<nonce>-<seq>`, so a record says which script made it. Never derived
from the content, never ordered by time, and never used as a sort key.

***

### private?

> `optional` **private?**: `boolean`

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/chat.ts:129](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/chat.ts#L129)

***

### replies?

> `optional` **replies?**: `Record`\<`string`, `Partial`\<[`AIChatMessageParam`](../type-aliases/AIChatMessageParam.md)\>\>

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/chat.ts:128](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/chat.ts#L128)

***

### role

> **role**: [`AIChatRole`](../type-aliases/AIChatRole.md)

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/chat.ts:93](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/chat.ts#L93)

***

### thinking?

> `optional` **thinking?**: `string`

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/chat.ts:131](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/chat.ts#L131)

***

### tools?

> `optional` **tools?**: [`AIChatToolDefinition`](AIChatToolDefinition.md)[]

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/chat.ts:130](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/chat.ts#L130)

***

### toRole?

> `optional` **toRole?**: `string` \| `string`[] \| `Record`\<`string`, `Partial`\<[`AIChatMessageParam`](../type-aliases/AIChatMessageParam.md)\>\>

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/chat.ts:127](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/chat.ts#L127)

***

### usage?

> `optional` **usage?**: [`UsageInfo`](UsageInfo.md)

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/chat.ts:126](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/chat.ts#L126)

What the call that answered with this record cost, in the tokens of the model that made it:
`promptTokens` is the prompt that ended here, `completionTokens` what the model made of it. Stamped
by the runtime on the assistant record it pushes, so the size of a prompt stays auditable from the
history archive, and the next prompt is measured from here instead of counted again.
