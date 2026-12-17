[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / CmdArgParsedCommand

# Interface: CmdArgParsedCommand

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/command-parser/types.ts:321](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/command-parser/types.ts#L321)

The full structure of a parsed command.

## Properties

### args

> **args**: `any`

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/command-parser/types.ts:325](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/command-parser/types.ts#L325)

The parsed arguments, either simplified or in map format

***

### command

> **command**: `string`

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/command-parser/types.ts:323](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/command-parser/types.ts#L323)

The command name (the identifier before the parentheses)

***

### flags?

> `optional` **flags?**: [`CmdArgFlagsRecord`](../type-aliases/CmdArgFlagsRecord.md)

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/command-parser/types.ts:327](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/command-parser/types.ts#L327)

Special parameters (Flags) map (if present)
