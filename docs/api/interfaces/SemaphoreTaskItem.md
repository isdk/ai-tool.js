[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / SemaphoreTaskItem

# Interface: SemaphoreTaskItem

Defined in: @isdk/util/dist/index.d.ts:1022

Structure of an internal waiting task item.

## Extends

- [`BinarySemaphoreAcquireOptions`](BinarySemaphoreAcquireOptions.md)

## Indexable

> \[`n`: `string`\]: `any`

Allows extending with additional custom options.

## Properties

### reject

> **reject**: (`reason?`) => `void`

Defined in: @isdk/util/dist/index.d.ts:1030

Reject function called when acquisition fails (e.g., on abort).

#### Parameters

##### reason?

`any`

#### Returns

`void`

***

### resolve

> **resolve**: (`value`) => `void`

Defined in: @isdk/util/dist/index.d.ts:1026

Resolve function called on successful acquisition, receiving the release function.

#### Parameters

##### value

`any`

#### Returns

`void`

***

### signal?

> `optional` **signal?**: `AbortSignal`

Defined in: @isdk/util/dist/index.d.ts:973

Optional `AbortSignal` to cancel the acquire operation.
If the signal is aborted before a token is acquired, the returned Promise will be rejected
with an `AbortError`.

#### Inherited from

[`BinarySemaphoreAcquireOptions`](BinarySemaphoreAcquireOptions.md).[`signal`](BinarySemaphoreAcquireOptions.md#signal)

***

### token?

> `optional` **token?**: `any`

Defined in: @isdk/util/dist/index.d.ts:1034

Token associated with this task.
