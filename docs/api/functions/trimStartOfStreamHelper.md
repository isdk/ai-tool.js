[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / trimStartOfStreamHelper

# Function: trimStartOfStreamHelper()

> **trimStartOfStreamHelper**(): (`text`) => `string`

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/stream/ai-stream.ts:93](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/stream/ai-stream.ts#L93)

Returns a stateful function that, when invoked, trims leading whitespace
from the input text. The trimming only occurs on the first invocation, ensuring that
subsequent calls do not alter the input text. This is particularly useful in scenarios
where a text stream is being processed and only the initial whitespace should be removed.

## Returns

A function that takes a string as input and returns a string
with leading whitespace removed if it is the first invocation; otherwise, it returns the input unchanged.

(`text`) => `string`

## Example

```ts
const trimStart = trimStartOfStreamHelper();
const output1 = trimStart("   text"); // "text"
const output2 = trimStart("   text"); // "   text"
```
