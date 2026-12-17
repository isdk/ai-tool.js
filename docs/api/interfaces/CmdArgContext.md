[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / CmdArgContext

# Interface: CmdArgContext

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/command-parser/types.ts:114](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/command-parser/types.ts#L114)

Symbol used to mark a result object returned by an ArgProcessor.
...

## Properties

### CmdArgParser

> **CmdArgParser**: [`CmdArgParser`](../classes/CmdArgParser.md)

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/command-parser/types.ts:135](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/command-parser/types.ts#L135)

Reference to the CmdArgParser instance for recursive parsing

***

### identifierAsName?

> `optional` **identifierAsName?**: `string`

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/command-parser/types.ts:125](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/command-parser/types.ts#L125)

If the argument is positional and its raw text is a valid identifier,
this holds that identifier name (used for auto-mapping).

***

### index

> **index**: `number`

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/command-parser/types.ts:129](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/command-parser/types.ts#L129)

The 0-based index of this argument in the positional sequence

***

### isNamed

> **isNamed**: `boolean`

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/command-parser/types.ts:116](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/command-parser/types.ts#L116)

True if the argument was explicitly assigned using an assigner (e.g., k=v)

***

### name?

> `optional` **name?**: `string`

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/command-parser/types.ts:120](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/command-parser/types.ts#L120)

The explicitly specified name (k) in a `k=v` pair

***

### options

> **options**: [`CmdArgParserOptions`](CmdArgParserOptions.md)

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/command-parser/types.ts:133](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/command-parser/types.ts#L133)

The configuration options used by the CmdArgParser

***

### rawValue

> **rawValue**: `string`

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/command-parser/types.ts:118](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/command-parser/types.ts#L118)

The raw input substring of this argument (after stripping the name and assigner if present)

***

### scope?

> `optional` **scope?**: `Record`\<`string`, `any`\>

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/command-parser/types.ts:131](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/command-parser/types.ts#L131)

The evaluation scope containing variables and functions

***

### tokens

> **tokens**: [`CmdArgToken`](CmdArgToken.md)[]

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/command-parser/types.ts:127](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/command-parser/types.ts#L127)

All lexical tokens belonging to this argument
