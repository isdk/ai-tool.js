[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / CmdArgFlagValue

# Type Alias: CmdArgFlagValue

> **CmdArgFlagValue** = `Boolean` \| `String` \| `Number` \| `any` & [`CmdArgFlagMetadata`](../interfaces/CmdArgFlagMetadata.md)

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/command-parser/types.ts:47](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/command-parser/types.ts#L47)

A flag value is a wrapped primitive (Boolean, String, Number) or object
that carries its prefix metadata via CMD_ARG_FLAG_SYMBOL.
