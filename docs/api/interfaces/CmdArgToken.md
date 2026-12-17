[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / CmdArgToken

# Interface: CmdArgToken

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/command-parser/types.ts:86](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/command-parser/types.ts#L86)

Represents a lexical CmdArgToken with its type, value, and source position.

## Properties

### end

> **end**: `number`

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/command-parser/types.ts:94](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/command-parser/types.ts#L94)

Ending index in the input string

***

### start

> **start**: `number`

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/command-parser/types.ts:92](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/command-parser/types.ts#L92)

Starting index in the input string

***

### type

> **type**: [`CmdArgTokenType`](../enumerations/CmdArgTokenType.md)

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/command-parser/types.ts:88](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/command-parser/types.ts#L88)

The type of the CmdArgToken

***

### value

> **value**: `string`

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/command-parser/types.ts:90](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/command-parser/types.ts#L90)

The literal string value of the CmdArgToken
