[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / AIChatUserMessageParam

# Interface: AIChatUserMessageParam

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/chat.ts:141](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/chat.ts#L141)

## Extends

- [`AIChatMessageParamBase`](AIChatMessageParamBase.md)

## Indexable

> \[`name`: `string`\]: `any`

## Properties

### \_omitted?

> `optional` **\_omitted?**: `boolean`

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/chat.ts:105](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/chat.ts#L105)

The record is folded away from the LLM projection. The archive keeps the row, so a folded record
stays readable back. Folded records are a prefix of the interaction view: see
`ai-tool-agent` `projectMessages`.

#### Inherited from

[`AIChatMessageParamBase`](AIChatMessageParamBase.md).[`_omitted`](AIChatMessageParamBase.md#_omitted)

***

### \_summary?

> `optional` **\_summary?**: `string`

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/chat.ts:111](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/chat.ts#L111)

Marks a summary row: the row the folded records were summarized into. A summary row carries its
own id here and never carries `_omitted`, unless it has been folded into a newer summary; a
folded record carries the id of the summary that covers it.

#### Inherited from

[`AIChatMessageParamBase`](AIChatMessageParamBase.md).[`_summary`](AIChatMessageParamBase.md#_summary)

***

### \_summaryFrom?

> `optional` **\_summaryFrom?**: `string`

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/chat.ts:118](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/chat.ts#L118)

The time range a summary row covers — the records it folded, not the moment it was made (a
summary's `createdAt` is its birth, same clock as its `mid`). The journal can derive this from
its `omittedMids[]`, but `appendLog` is an optional capability: the archive row stays
self-describing on its own.

#### Inherited from

[`AIChatMessageParamBase`](AIChatMessageParamBase.md).[`_summaryFrom`](AIChatMessageParamBase.md#_summaryfrom)

***

### \_summaryTo?

> `optional` **\_summaryTo?**: `string`

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/chat.ts:119](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/chat.ts#L119)

#### Inherited from

[`AIChatMessageParamBase`](AIChatMessageParamBase.md).[`_summaryTo`](AIChatMessageParamBase.md#_summaryto)

***

### charId?

> `optional` **charId?**: `string`

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/chat.ts:148](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/chat.ts#L148)

***

### content

> **content**: `string` \| [`AIChatContentPart`](../type-aliases/AIChatContentPart.md)[]

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/chat.ts:143](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/chat.ts#L143)

***

### createdAt?

> `optional` **createdAt?**: `string` \| `Date`

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/chat.ts:145](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/chat.ts#L145)

***

### from?

> `optional` **from?**: `string`

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/chat.ts:150](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/chat.ts#L150)

***

### mid?

> `optional` **mid?**: `string`

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/chat.ts:99](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/chat.ts#L99)

The identity of an interaction record, stamped by the runtime when the message enters the
interaction view: `<scriptId>-<nonce>-<seq>`, so a record says which script made it. Never derived
from the content, never ordered by time, and never used as a sort key.

#### Inherited from

[`AIChatMessageParamBase`](AIChatMessageParamBase.md).[`mid`](AIChatMessageParamBase.md#mid)

***

### private?

> `optional` **private?**: `boolean`

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/chat.ts:129](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/chat.ts#L129)

#### Inherited from

[`AIChatMessageParamBase`](AIChatMessageParamBase.md).[`private`](AIChatMessageParamBase.md#private)

***

### replies?

> `optional` **replies?**: `Record`\<`string`, `Partial`\<[`AIChatMessageParam`](../type-aliases/AIChatMessageParam.md)\>\>

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/chat.ts:128](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/chat.ts#L128)

#### Inherited from

[`AIChatMessageParamBase`](AIChatMessageParamBase.md).[`replies`](AIChatMessageParamBase.md#replies)

***

### role

> **role**: `"user"`

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/chat.ts:142](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/chat.ts#L142)

#### Overrides

[`AIChatMessageParamBase`](AIChatMessageParamBase.md).[`role`](AIChatMessageParamBase.md#role)

***

### templateFormat?

> `optional` **templateFormat?**: `string`

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/chat.ts:151](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/chat.ts#L151)

***

### thinking?

> `optional` **thinking?**: `string`

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/chat.ts:131](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/chat.ts#L131)

#### Inherited from

[`AIChatMessageParamBase`](AIChatMessageParamBase.md).[`thinking`](AIChatMessageParamBase.md#thinking)

***

### tools?

> `optional` **tools?**: [`AIChatToolDefinition`](AIChatToolDefinition.md)[]

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/chat.ts:130](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/chat.ts#L130)

#### Inherited from

[`AIChatMessageParamBase`](AIChatMessageParamBase.md).[`tools`](AIChatMessageParamBase.md#tools)

***

### toRole?

> `optional` **toRole?**: `string` \| `string`[] \| `Record`\<`string`, `Partial`\<[`AIChatMessageParam`](../type-aliases/AIChatMessageParam.md)\>\>

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/chat.ts:127](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/chat.ts#L127)

#### Inherited from

[`AIChatMessageParamBase`](AIChatMessageParamBase.md).[`toRole`](AIChatMessageParamBase.md#torole)

***

### updatedAt?

> `optional` **updatedAt?**: `string` \| `Date`

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/chat.ts:146](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/chat.ts#L146)

***

### usage?

> `optional` **usage?**: [`UsageInfo`](UsageInfo.md)

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/chat.ts:126](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/chat.ts#L126)

What the call that answered with this record cost, in the tokens of the model that made it:
`promptTokens` is the prompt that ended here, `completionTokens` what the model made of it. Stamped
by the runtime on the assistant record it pushes, so the size of a prompt stays auditable from the
history archive, and the next prompt is measured from here instead of counted again.

#### Inherited from

[`AIChatMessageParamBase`](AIChatMessageParamBase.md).[`usage`](AIChatMessageParamBase.md#usage)
