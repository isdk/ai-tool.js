[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / CmdArgParseResult

# Interface: CmdArgParseResult

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/command-parser/types.ts:289](https://github.com/isdk/ai-tool.js/blob/7754b309213a892d475e36fe0477381bb0eb13c1/src/utils/command-parser/types.ts#L289)

The internal structured result of the parsing process.

## Properties

### args

> **args**: `any`[]

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/command-parser/types.ts:291](https://github.com/isdk/ai-tool.js/blob/7754b309213a892d475e36fe0477381bb0eb13c1/src/utils/command-parser/types.ts#L291)

Positional arguments array. Indices correspond to the appearance order.

***

### flags

> **flags**: [`CmdArgFlagsRecord`](../type-aliases/CmdArgFlagsRecord.md)

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/command-parser/types.ts:295](https://github.com/isdk/ai-tool.js/blob/7754b309213a892d475e36fe0477381bb0eb13c1/src/utils/command-parser/types.ts#L295)

Special parameters (Flags) map. Values are usually Boolean but can be any type.

***

### namedArgs

> **namedArgs**: `Record`\<`string`, `any`\>

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/command-parser/types.ts:293](https://github.com/isdk/ai-tool.js/blob/7754b309213a892d475e36fe0477381bb0eb13c1/src/utils/command-parser/types.ts#L293)

Named arguments map, combining explicit `k=v`, auto-mapped IDs, and Processor results.

***

### namedIndices

> **namedIndices**: `Set`\<`number`\>

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/command-parser/types.ts:297](https://github.com/isdk/ai-tool.js/blob/7754b309213a892d475e36fe0477381bb0eb13c1/src/utils/command-parser/types.ts#L297)

A set of numeric indices that were populated by explicitly named arguments.
