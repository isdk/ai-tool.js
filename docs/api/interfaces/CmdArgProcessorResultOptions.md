[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / CmdArgProcessorResultOptions

# Interface: CmdArgProcessorResultOptions

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/command-parser/types.ts:100](https://github.com/isdk/ai-tool.js/blob/7754b309213a892d475e36fe0477381bb0eb13c1/src/utils/command-parser/types.ts#L100)

Options for processors to control how the parsed value is distributed in the final result.

## Properties

### excludePositional?

> `optional` **excludePositional?**: `boolean`

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/command-parser/types.ts:105](https://github.com/isdk/ai-tool.js/blob/7754b309213a892d475e36fe0477381bb0eb13c1/src/utils/command-parser/types.ts#L105)

If true, the argument will be excluded from the positional `args` array.
Useful when a positional argument is intended to be treated as a named parameter only.
