[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / SemaphoreIsReadyFuncType

# Type Alias: SemaphoreIsReadyFuncType

> **SemaphoreIsReadyFuncType** = () => `Promise`\<`boolean`\> \| `boolean`

Defined in: @isdk/util/dist/index.d.ts:933

Type definition for a readiness check function.
Can be a synchronous or asynchronous function. Returns `true` when the semaphore is ready to accept new requests.

## Returns

`Promise`\<`boolean`\> \| `boolean`
