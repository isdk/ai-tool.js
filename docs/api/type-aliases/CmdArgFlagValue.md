[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / CmdArgFlagValue

# Type Alias: CmdArgFlagValue

> **CmdArgFlagValue** = `Boolean` \| `String` \| `Number` \| `any` & [`CmdArgFlagMetadata`](../interfaces/CmdArgFlagMetadata.md)

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/command-parser/types.ts:47](https://github.com/isdk/ai-tool.js/blob/7754b309213a892d475e36fe0477381bb0eb13c1/src/utils/command-parser/types.ts#L47)

A flag value is a wrapped primitive (Boolean, String, Number) or object
that carries its prefix metadata via CMD_ARG_FLAG_SYMBOL.
