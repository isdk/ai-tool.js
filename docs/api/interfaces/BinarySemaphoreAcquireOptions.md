[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / BinarySemaphoreAcquireOptions

# Interface: BinarySemaphoreAcquireOptions

Defined in: @isdk/util/dist/index.d.ts:967

Options for acquiring the semaphore.

## Extended by

- [`SemaphoreTaskItem`](SemaphoreTaskItem.md)

## Indexable

> \[`n`: `string`\]: `any`

Allows extending with additional custom options.

## Properties

### signal?

> `optional` **signal?**: `AbortSignal`

Defined in: @isdk/util/dist/index.d.ts:973

Optional `AbortSignal` to cancel the acquire operation.
If the signal is aborted before a token is acquired, the returned Promise will be rejected
with an `AbortError`.
