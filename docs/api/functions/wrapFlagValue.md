[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / wrapFlagValue

# Function: wrapFlagValue()

> **wrapFlagValue**(`value`, `prefix`): `any`

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/command-parser/utils.ts:49](https://github.com/isdk/ai-tool.js/blob/7754b309213a892d475e36fe0477381bb0eb13c1/src/utils/command-parser/utils.ts#L49)

Wraps a value with a Flag Symbol.
For primitive types (Boolean, String, Number), uses wrapper objects to support
non-enumerable property attachment.

## Parameters

### value

`any`

### prefix

`string`

## Returns

`any`
