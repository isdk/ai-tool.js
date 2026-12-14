[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / BinarySemaphoreOptions

# Interface: BinarySemaphoreOptions

Defined in: @isdk/util/dist/index.d.ts:937

Configuration options for a binary semaphore.

## Extended by

- [`SemaphoreOptions`](SemaphoreOptions.md)

## Properties

### capacity?

> `optional` **capacity?**: `number`

Defined in: @isdk/util/dist/index.d.ts:962

Initial pre-allocated capacity for the internal waiting queue.
Useful in high-performance scenarios where the expected concurrency is known in advance,
reducing dynamic resizing overhead.

***

### initFn?

> `optional` **initFn?**: () => `any`

Defined in: @isdk/util/dist/index.d.ts:943

Token initialization function.
Called when the semaphore is released and there are no waiting tasks and no token is provided.
Defaults to `() => '1'`.

#### Returns

`any`

***

### pauseFn?

> `optional` **pauseFn?**: () => `void`

Defined in: @isdk/util/dist/index.d.ts:950

Optional pause callback.
Called when the waiting queue starts to accumulate (the first task enters the queue).
Used to notify the upstream to stop sending data, preventing excessive pending Promises
that could lead to memory pressure.

#### Returns

`void`

***

### resumeFn?

> `optional` **resumeFn?**: () => `void`

Defined in: @isdk/util/dist/index.d.ts:956

Optional resume callback.
Called when the semaphore has available slots and `pauseFn` was previously invoked.
Must be provided together with `pauseFn`.

#### Returns

`void`
