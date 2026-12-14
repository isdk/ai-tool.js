[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / TaskAbortController

# Class: TaskAbortController

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:1473

## Extends

- `AbortController`

## Constructors

### Constructor

> **new TaskAbortController**(`parent`): `TaskAbortController`

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:1487

#### Parameters

##### parent

[`CancelableAbility`](CancelableAbility.md)

#### Returns

`TaskAbortController`

#### Overrides

`AbortController.constructor`

## Properties

### \_linkCleanup?

> `optional` **\_linkCleanup?**: () => `void`

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:1486

外部 signal 的解除链接函数；无 ctx 时也挂在 aborter 上，否则任务结束无人清理

#### Returns

`void`

***

### \_liveTasks?

> `optional` **\_liveTasks?**: `number`

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:1484

引用计数：任务（含其返回的流）仍未结束的数量，外部信号要等到此时才解除链接

***

### \_taskCount?

> `optional` **\_taskCount?**: `number`

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:1482

共享该 aborter 的嵌套任务引用计数，用于决定何时清理 timeout 定时器

***

### id?

> `optional` **id?**: [`AsyncTaskId`](../type-aliases/AsyncTaskId.md)

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:1474

***

### parent

> **parent**: [`CancelableAbility`](CancelableAbility.md)

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:1480

***

### signal

> `readonly` **signal**: `AbortSignal`

Defined in: @isdk/ai-tools/node\_modules/.pnpm/typescript@5.7.3/node\_modules/typescript/lib/lib.dom.d.ts:2501

Returns the AbortSignal object associated with this object.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/AbortController/signal)

#### Inherited from

`AbortController.signal`

***

### streamController?

> `optional` **streamController?**: `ReadableStreamDefaultController`\<`any`\>

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:1477

兼容性展示字段（last-wins），流的错误通知已改由 streamControllers 集合驱动

***

### streamControllers?

> `optional` **streamControllers?**: `any`[]

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:1479

共享该 aborter 的并发任务各自的流控制器（避免单值字段互相覆盖）

***

### timeoutId?

> `optional` **timeoutId?**: `any`

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:1475

## Methods

### abort()

> **abort**(`reason?`, `data?`): `void`

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:1488

Invoking this method will set this object's AbortSignal's aborted flag and signal to any observers that the associated activity is to be aborted.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/AbortController/abort)

#### Parameters

##### reason?

`string` \| `Error` \| [`CommonError`](CommonError.md)

##### data?

`any`

#### Returns

`void`

#### Overrides

`AbortController.abort`

***

### throwIfAborted()

> **throwIfAborted**(`alreadyRejected?`): `true` \| `undefined`

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:1489

#### Parameters

##### alreadyRejected?

`boolean`

#### Returns

`true` \| `undefined`

***

### ~~throwRejected()~~

> **throwRejected**(`alreadyRejected?`): `true` \| `undefined`

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:1493

#### Parameters

##### alreadyRejected?

`boolean`

#### Returns

`true` \| `undefined`

#### Deprecated

use throwIfAborted instead
