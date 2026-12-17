[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / readableFromAsyncIterable

# Function: readableFromAsyncIterable()

> **readableFromAsyncIterable**\<`T`\>(`iterable`): `ReadableStream`\<`T`\>

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/stream/ai-stream.ts:157](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/stream/ai-stream.ts#L157)

Implements `ReadableStream.from(asyncIterable)`, for engines that don't have it.
Cancelling the returned stream returns the underlying iterator, so an early
exit does not leave the producer running.

## Type Parameters

### T

`T`

## Parameters

### iterable

`AsyncIterable`\<`T`\>

## Returns

`ReadableStream`\<`T`\>

## See

https://github.com/whatwg/streams/commit/8d7a0bf26eb2cc23e884ddbaac7c1da4b91cf2bc
