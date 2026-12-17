[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / ITruncateToTokenLimitOptions

# Interface: ITruncateToTokenLimitOptions

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/truncate-to-token-limit.ts:4](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/truncate-to-token-limit.ts#L4)

## Extended by

- [`IReadTextFileChunksOptions`](IReadTextFileChunksOptions.md)

## Properties

### best?

> `optional` **best?**: `boolean`

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/truncate-to-token-limit.ts:9](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/truncate-to-token-limit.ts#L9)

***

### bySentence?

> `optional` **bySentence?**: `boolean`

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/truncate-to-token-limit.ts:5](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/truncate-to-token-limit.ts#L5)

***

### completeSentence?

> `optional` **completeSentence?**: `boolean`

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/truncate-to-token-limit.ts:10](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/truncate-to-token-limit.ts#L10)

***

### corrected?

> `optional` **corrected?**: `boolean`

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/truncate-to-token-limit.ts:11](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/truncate-to-token-limit.ts#L11)

***

### countLLMTokens?

> `optional` **countLLMTokens?**: (`text`, `modelId?`) => `Promise`\<`number`\>

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/truncate-to-token-limit.ts:13](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/truncate-to-token-limit.ts#L13)

#### Parameters

##### text

`string`

##### modelId?

`string`

#### Returns

`Promise`\<`number`\>

***

### modelId?

> `optional` **modelId?**: `string`

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/truncate-to-token-limit.ts:7](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/truncate-to-token-limit.ts#L7)

***

### sentences?

> `optional` **sentences?**: `string`[]

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/truncate-to-token-limit.ts:8](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/truncate-to-token-limit.ts#L8)

***

### size?

> `optional` **size?**: `number`

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/truncate-to-token-limit.ts:6](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/truncate-to-token-limit.ts#L6)

***

### truncLastSection?

> `optional` **truncLastSection?**: `boolean`

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/truncate-to-token-limit.ts:12](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/truncate-to-token-limit.ts#L12)
