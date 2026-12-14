[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / CmdArgMapResult

# Interface: CmdArgMapResult

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/command-parser/types.ts:309](https://github.com/isdk/ai-tool.js/blob/7754b309213a892d475e36fe0477381bb0eb13c1/src/utils/command-parser/types.ts#L309)

Result structure when mode is 'map'.

## Properties

### args

> **args**: `any`[]

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/command-parser/types.ts:311](https://github.com/isdk/ai-tool.js/blob/7754b309213a892d475e36fe0477381bb0eb13c1/src/utils/command-parser/types.ts#L311)

Positional arguments array

***

### flags?

> `optional` **flags?**: [`CmdArgFlagsRecord`](../type-aliases/CmdArgFlagsRecord.md)

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/command-parser/types.ts:315](https://github.com/isdk/ai-tool.js/blob/7754b309213a892d475e36fe0477381bb0eb13c1/src/utils/command-parser/types.ts#L315)

Special parameters (Flags) map

***

### namedArgs

> **namedArgs**: `Record`\<`string`, `any`\>

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/command-parser/types.ts:313](https://github.com/isdk/ai-tool.js/blob/7754b309213a892d475e36fe0477381bb0eb13c1/src/utils/command-parser/types.ts#L313)

Named arguments map
