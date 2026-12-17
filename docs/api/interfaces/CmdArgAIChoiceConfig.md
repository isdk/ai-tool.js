[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / CmdArgAIChoiceConfig

# Interface: CmdArgAIChoiceConfig

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/command-parser/types.ts:267](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/command-parser/types.ts#L267)

Configuration for AI selection logic (used by ChoiceArgProcessor).

## Example

```ts
"|item1|item2:maxPick=2"
```

## Properties

### end?

> `optional` **end?**: `string`

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/command-parser/types.ts:283](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/command-parser/types.ts#L283)

Closing character/string for the selection UI

***

### items?

> `optional` **items?**: `string`[]

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/command-parser/types.ts:269](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/command-parser/types.ts#L269)

List of items to choose from

***

### maxPick?

> `optional` **maxPick?**: `number`

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/command-parser/types.ts:271](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/command-parser/types.ts#L271)

Maximum number of items that can be picked

***

### minPick?

> `optional` **minPick?**: `number`

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/command-parser/types.ts:273](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/command-parser/types.ts#L273)

Minimum number of items that must be picked

***

### prefix?

> `optional` **prefix?**: `string`

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/command-parser/types.ts:277](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/command-parser/types.ts#L277)

Prefix to add to the result

***

### separator?

> `optional` **separator?**: `string`

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/command-parser/types.ts:275](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/command-parser/types.ts#L275)

Separator for the resulting choice string

***

### suffix?

> `optional` **suffix?**: `string`

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/command-parser/types.ts:279](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/command-parser/types.ts#L279)

Suffix to add to the result

***

### type?

> `optional` **type?**: `"ai"` \| `"random"`

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/command-parser/types.ts:281](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/command-parser/types.ts#L281)

Selection strategy: 'random' for random pick, 'ai' for AI-assisted pick
