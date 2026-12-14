[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / BinarySemaphoreReleaseOptions

# Interface: BinarySemaphoreReleaseOptions

Defined in: @isdk/util/dist/index.d.ts:982

Options for releasing the semaphore.

## Indexable

> \[`n`: `string`\]: `any`

Allows extending with additional custom options.

## Properties

### token?

> `optional` **token?**: `any`

Defined in: @isdk/util/dist/index.d.ts:987

Optional token to return. If a custom `initFn` is used, the corresponding token should
be provided when releasing.
