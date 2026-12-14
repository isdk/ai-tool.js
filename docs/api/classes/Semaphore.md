[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / Semaphore

# Class: Semaphore

Defined in: @isdk/util/dist/index.d.ts:1222

Counting Semaphore implementation.

Extends the binary semaphore to allow a configurable maximum concurrency (`maxConcurrency`).
Supports an optional readiness check (`isReadyFn`).

## Example

```ts
const semaphore = new Semaphore(5); // Allow 5 concurrent operations

async function fetchData(id: number) {
  const release = await semaphore.acquire();
  try {
    console.log(`Fetching data ${id}, pending: ${semaphore.pendingCount}`);
    // ... async operation
  } finally {
    release();
  }
}
```

## Extends

- [`BinarySemaphore`](BinarySemaphore.md)

## Constructors

### Constructor

> **new Semaphore**(`maxConcurrency`, `options?`): `Semaphore`

Defined in: @isdk/util/dist/index.d.ts:1236

Creates a new counting semaphore instance.

#### Parameters

##### maxConcurrency

`number` \| [`SemaphoreOptions`](../interfaces/SemaphoreOptions.md)

The maximum concurrency, or a configuration object containing concurrency settings.

##### options?

[`SemaphoreOptions`](../interfaces/SemaphoreOptions.md)

Additional configuration options.

#### Returns

`Semaphore`

#### Throws

If no valid concurrency is specified.

#### Overrides

[`BinarySemaphore`](BinarySemaphore.md).[`constructor`](BinarySemaphore.md#constructor)

## Properties

### \_activeCount

> `protected` **\_activeCount**: `number`

Defined in: @isdk/util/dist/index.d.ts:1076

The total count of active (acquired but not released) operations.

#### Inherited from

[`BinarySemaphore`](BinarySemaphore.md).[`_activeCount`](BinarySemaphore.md#_activecount)

***

### emitter

> `protected` **emitter**: `EventEmitter`

Defined in: @isdk/util/dist/index.d.ts:1064

Internal event emitter for coordinating release and dispatch logic.

#### Inherited from

[`BinarySemaphore`](BinarySemaphore.md).[`emitter`](BinarySemaphore.md#emitter)

***

### free

> `protected` **free**: `Deque`\<`any`\>

Defined in: @isdk/util/dist/index.d.ts:1226

Queue of free tokens.

#### Overrides

[`BinarySemaphore`](BinarySemaphore.md).[`free`](BinarySemaphore.md#free)

***

### initTokenFn

> `protected` **initTokenFn**: (`token?`) => `void`

Defined in: @isdk/util/dist/index.d.ts:1072

Token initialization function.

#### Parameters

##### token?

`any`

#### Returns

`void`

#### Inherited from

[`BinarySemaphore`](BinarySemaphore.md).[`initTokenFn`](BinarySemaphore.md#inittokenfn)

***

### maxConcurrency

> `readonly` **maxConcurrency**: `number`

Defined in: @isdk/util/dist/index.d.ts:1224

The maximum concurrency limit.

***

### paused

> `protected` **paused**: `boolean`

Defined in: @isdk/util/dist/index.d.ts:1074

Whether the semaphore is currently paused.

#### Inherited from

[`BinarySemaphore`](BinarySemaphore.md).[`paused`](BinarySemaphore.md#paused)

***

### pauseFn?

> `protected` `optional` **pauseFn?**: () => `void`

Defined in: @isdk/util/dist/index.d.ts:1068

Pause callback invoked when the backlog accumulates.

#### Returns

`void`

#### Inherited from

[`BinarySemaphore`](BinarySemaphore.md).[`pauseFn`](BinarySemaphore.md#pausefn)

***

### resumeFn?

> `protected` `optional` **resumeFn?**: () => `void`

Defined in: @isdk/util/dist/index.d.ts:1070

Resume callback invoked when capacity becomes available.

#### Returns

`void`

#### Inherited from

[`BinarySemaphore`](BinarySemaphore.md).[`resumeFn`](BinarySemaphore.md#resumefn)

***

### useDefaultTokens

> `protected` **useDefaultTokens**: `boolean`

Defined in: @isdk/util/dist/index.d.ts:1066

Whether the default token initialization function is being used.

#### Inherited from

[`BinarySemaphore`](BinarySemaphore.md).[`useDefaultTokens`](BinarySemaphore.md#usedefaulttokens)

***

### waiting

> `readonly` **waiting**: `Deque`\<[`SemaphoreTaskItem`](../interfaces/SemaphoreTaskItem.md) \| `undefined`\>

Defined in: @isdk/util/dist/index.d.ts:1060

The queue of tasks waiting to acquire the semaphore.

#### Inherited from

[`BinarySemaphore`](BinarySemaphore.md).[`waiting`](BinarySemaphore.md#waiting)

## Accessors

### activeCount

#### Get Signature

> **get** **activeCount**(): `number`

Defined in: @isdk/util/dist/index.d.ts:1193

Gets the total number of active operations.

Includes:
- Operations waiting in the queue to acquire the semaphore (`pendingCount`).
- Operations that have successfully acquired but not yet released.

##### Returns

`number`

The total number of active operations.

#### Inherited from

[`BinarySemaphore`](BinarySemaphore.md).[`activeCount`](BinarySemaphore.md#activecount)

***

### pendingCount

#### Get Signature

> **get** **pendingCount**(): `number`

Defined in: @isdk/util/dist/index.d.ts:1199

Gets the number of callers currently waiting in the queue.

##### Returns

`number`

The number of pending Promises.

#### Inherited from

[`BinarySemaphore`](BinarySemaphore.md).[`pendingCount`](BinarySemaphore.md#pendingcount)

## Methods

### \_dispatchTask()

> **\_dispatchTask**(`task`, `options?`): `void`

Defined in: @isdk/util/dist/index.d.ts:1118

**`Internal`**

Dispatches a token to a waiting task.

#### Parameters

##### task

[`SemaphoreTaskItem`](../interfaces/SemaphoreTaskItem.md)

The waiting task item.

##### options?

[`BinarySemaphoreReleaseOptions`](../interfaces/BinarySemaphoreReleaseOptions.md)

Options passed during release.

#### Returns

`void`

#### Inherited from

[`BinarySemaphore`](BinarySemaphore.md).[`_dispatchTask`](BinarySemaphore.md#_dispatchtask)

***

### \_newReleaser()

> **\_newReleaser**(`options?`): `BinarySemaphoreReleaserFunc`

Defined in: @isdk/util/dist/index.d.ts:1110

**`Internal`**

Creates a new release function.
Ensures the release logic is only executed once and carries the relevant release options.

#### Parameters

##### options?

[`BinarySemaphoreReleaseOptions`](../interfaces/BinarySemaphoreReleaseOptions.md)

Release options.

#### Returns

`BinarySemaphoreReleaserFunc`

A callable release function.

#### Inherited from

[`BinarySemaphore`](BinarySemaphore.md).[`_newReleaser`](BinarySemaphore.md#_newreleaser)

***

### abort()

> **abort**(`reason?`): `void`

Defined in: @isdk/util/dist/index.d.ts:1183

Aborts all waiting tasks.

All Promises in the waiting queue will be rejected with an `AbortError`.

#### Parameters

##### reason?

`any`

The reason for aborting.

#### Returns

`void`

#### Inherited from

[`BinarySemaphore`](BinarySemaphore.md).[`abort`](BinarySemaphore.md#abort)

***

### acquire()

> **acquire**(`options?`): `Promise`\<`BinarySemaphoreReleaserFunc`\>

Defined in: @isdk/util/dist/index.d.ts:1157

Acquires the semaphore.

If the semaphore is currently available, the promise resolves immediately.
Otherwise, the caller is added to the waiting queue until a token is released.

Flow:
1. Increments the active count.
2. Attempts immediate token acquisition via `tryAcquire`.
3. If `tryAcquire` returns an async result (detected by `isAsync`), waits for it to resolve.
4. If no token is obtained, pushes the task into the `waiting` queue and handles optional `AbortSignal`.
5. If this is the first task in the queue and `pauseFn` is defined, triggers the pause callback.

#### Parameters

##### options?

[`BinarySemaphoreAcquireOptions`](../interfaces/BinarySemaphoreAcquireOptions.md)

Acquire options, may include `signal` for cancellation.

#### Returns

`Promise`\<`BinarySemaphoreReleaserFunc`\>

A Promise that resolves to a release function (`BinarySemaphoreReleaserFunc`).

#### Inherited from

[`BinarySemaphore`](BinarySemaphore.md).[`acquire`](BinarySemaphore.md#acquire)

***

### drain()

> **drain**(): `Promise`\<`any`[]\>

Defined in: @isdk/util/dist/index.d.ts:1269

Drains all concurrent slots, ensuring no other operations are running.

Useful for clearing the concurrency environment before a critical operation.

#### Returns

`Promise`\<`any`[]\>

A Promise resolving to an array of all acquired tokens.

#### Overrides

[`BinarySemaphore`](BinarySemaphore.md).[`drain`](BinarySemaphore.md#drain)

***

### init()

> **init**(`options`): `void`

Defined in: @isdk/util/dist/index.d.ts:1101

Initializes event listeners. Called in the constructor.

#### Parameters

##### options

[`BinarySemaphoreOptions`](../interfaces/BinarySemaphoreOptions.md)

Configuration options.

#### Returns

`void`

#### Inherited from

[`BinarySemaphore`](BinarySemaphore.md).[`init`](BinarySemaphore.md#init)

***

### initFree()

> **initFree**(`options`): `void`

Defined in: @isdk/util/dist/index.d.ts:1241

Initializes the token pool, filling it to the maximum concurrency.

#### Parameters

##### options

[`SemaphoreOptions`](../interfaces/SemaphoreOptions.md)

Configuration options.

#### Returns

`void`

#### Overrides

[`BinarySemaphore`](BinarySemaphore.md).[`initFree`](BinarySemaphore.md#initfree)

***

### lock()

> **lock**(`options?`): `any`

Defined in: @isdk/util/dist/index.d.ts:1261

Takes a token from the free token pool.

#### Parameters

##### options?

[`BinarySemaphoreAcquireOptions`](../interfaces/BinarySemaphoreAcquireOptions.md)

Acquire options.

#### Returns

`any`

A token if the pool is not empty, otherwise `undefined`.

#### Overrides

[`BinarySemaphore`](BinarySemaphore.md).[`lock`](BinarySemaphore.md#lock)

***

### onReleased()

> **onReleased**(`options?`): `void`

Defined in: @isdk/util/dist/index.d.ts:1096

Internal handler executed when the semaphore is released.
Checks the waiting queue: if there is a task, dispatches the token to it;
otherwise, returns the token to the free pool and conditionally calls `resumeFn`.

#### Parameters

##### options?

[`BinarySemaphoreReleaseOptions`](../interfaces/BinarySemaphoreReleaseOptions.md)

Release options, may include a token.

#### Returns

`void`

#### Inherited from

[`BinarySemaphore`](BinarySemaphore.md).[`onReleased`](BinarySemaphore.md#onreleased)

***

### release()

> **release**(`options?`): `void`

Defined in: @isdk/util/dist/index.d.ts:1166

Releases the semaphore, incrementing available execution slots.

If there are tasks in the waiting queue, the next task will be dispatched.
This method decrements `activeCount` and emits a `'release'` event.

#### Parameters

##### options?

[`BinarySemaphoreReleaseOptions`](../interfaces/BinarySemaphoreReleaseOptions.md)

Release options.

#### Returns

`void`

#### Inherited from

[`BinarySemaphore`](BinarySemaphore.md).[`release`](BinarySemaphore.md#release)

***

### tryAcquire()

> **tryAcquire**(`options?`): `any`

Defined in: @isdk/util/dist/index.d.ts:1250

Attempts to acquire a token, including the readiness check.

If `isReadyFn` is defined, it will be called first. The acquisition only proceeds if it returns `true`.

#### Parameters

##### options?

[`BinarySemaphoreAcquireOptions`](../interfaces/BinarySemaphoreAcquireOptions.md)

Acquire options.

#### Returns

`any`

A token, a Promise (when the readiness check is async), or `undefined`.

#### Overrides

[`BinarySemaphore`](BinarySemaphore.md).[`tryAcquire`](BinarySemaphore.md#tryacquire)

***

### unlock()

> **unlock**(`token?`): `void`

Defined in: @isdk/util/dist/index.d.ts:1255

Returns a token to the free token pool.

#### Parameters

##### token?

`any`

The token to return.

#### Returns

`void`

#### Overrides

[`BinarySemaphore`](BinarySemaphore.md).[`unlock`](BinarySemaphore.md#unlock)
