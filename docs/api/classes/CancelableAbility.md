[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / CancelableAbility

# Class: CancelableAbility

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:1501

## Indexable

> \[`name`: `string`\]: `any`

## Constructors

### Constructor

> **new CancelableAbility**(): `CancelableAbility`

#### Returns

`CancelableAbility`

## Properties

### \_\_task\_aborter

> **\_\_task\_aborter**: [`TaskAbortControllers`](../interfaces/TaskAbortControllers.md) \| [`TaskAbortController`](TaskAbortController.md) \| `undefined`

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:1510

***

### \_\_task\_semaphore

> **\_\_task\_semaphore**: [`Semaphore`](Semaphore.md) \| `undefined`

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:1511

***

### \_asyncFeatures?

> `optional` **\_asyncFeatures?**: `number`

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:1502

***

### \_isReadyFn?

> `optional` **\_isReadyFn?**: [`SemaphoreIsReadyFuncType`](../type-aliases/SemaphoreIsReadyFuncType.md)

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:1504

***

### \_maxTaskConcurrency

> **\_maxTaskConcurrency**: `number` \| `undefined`

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:1503

***

### cleanMultiTaskAborter

> **cleanMultiTaskAborter**: (`id`, `aborters`) => `void`

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:1509

#### Parameters

##### id

[`AsyncTaskId`](../type-aliases/AsyncTaskId.md)

##### aborters

[`TaskAbortControllers`](../interfaces/TaskAbortControllers.md)

#### Returns

`void`

***

### generateAsyncTaskId

> **generateAsyncTaskId**: (`taskId?`, `aborters?`) => [`AsyncTaskId`](../type-aliases/AsyncTaskId.md)

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:1508

#### Parameters

##### taskId?

[`AsyncTaskId`](../type-aliases/AsyncTaskId.md)

##### aborters?

[`TaskAbortControllers`](../interfaces/TaskAbortControllers.md)

#### Returns

[`AsyncTaskId`](../type-aliases/AsyncTaskId.md)

## Accessors

### maxTaskConcurrency

#### Get Signature

> **get** **maxTaskConcurrency**(): `number` \| `undefined`

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:1512

##### Returns

`number` \| `undefined`

***

### semaphore

#### Get Signature

> **get** **semaphore**(): `any`

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:1513

##### Returns

`any`

## Methods

### \_cleanMultiTaskAborter()

> **\_cleanMultiTaskAborter**(`id`, `aborters`): `void`

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:1525

#### Parameters

##### id

[`AsyncTaskId`](../type-aliases/AsyncTaskId.md)

##### aborters

[`TaskAbortControllers`](../interfaces/TaskAbortControllers.md)

#### Returns

`void`

***

### \_generateAsyncTaskId()

> **\_generateAsyncTaskId**(`taskId?`, `aborters?`): [`AsyncTaskId`](../type-aliases/AsyncTaskId.md)

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:1520

#### Parameters

##### taskId?

[`AsyncTaskId`](../type-aliases/AsyncTaskId.md)

##### aborters?

[`TaskAbortControllers`](../interfaces/TaskAbortControllers.md)

#### Returns

[`AsyncTaskId`](../type-aliases/AsyncTaskId.md)

***

### \_resolveTaskId()

> **\_resolveTaskId**(`taskId?`): [`AsyncTaskId`](../type-aliases/AsyncTaskId.md) \| `undefined`

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:1533

为本次调用解析每任务 taskId（multitask 模式下预生成并返回）。

并发任务可能共享同一个 ctx（如同一个 `with()` runner 上的并发 `run()`）与同一个 aborter，
因此 taskId 必须在调用方作为局部变量持有、通过闭包传递，
而不能存到共享对象上（`ctx.taskId` / `aborter.id` 都会被覆盖）。

#### Parameters

##### taskId?

[`AsyncTaskId`](../type-aliases/AsyncTaskId.md)

#### Returns

[`AsyncTaskId`](../type-aliases/AsyncTaskId.md) \| `undefined`

***

### \_runCancelableTask()

> **\_runCancelableTask**\<`Output`\>(`runTask`, `params`, `aborter`, `taskId?`): `Promise`\<`Output`\>

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:1548

执行任务并绑定清理逻辑（任务池注销 / 流管道 / timeout 清理 / 外部信号监听清理）。

- 通过 Promise.resolve().then 延迟调用 runTask，使同步 throw 也走 reject 路径，
  保证 .catch/.finally 清理逻辑必然执行，避免 aborter 泄漏。
- 引用计数：嵌套任务复用同一个 aborter 时，只有最后一个任务结束时才清理 timeout
  定时器，保证 timeout 覆盖整个任务链。计数以“已启动”的任务为准（排队中尚未
  运行的任务不计入），故并发共享 aborter + 信号量排队时，最后一个启动的任务
  结束即清理定时器，组级 deadline 以启动阶段为界。

#### Type Parameters

##### Output

`Output` = `any`

#### Parameters

##### runTask

(`params`, `aborter`) => `Promise`\<`Output`\>

##### params

`Record`\<`string`, `any`\>

##### aborter

[`TaskAbortController`](TaskAbortController.md)

##### taskId?

[`AsyncTaskId`](../type-aliases/AsyncTaskId.md)

#### Returns

`Promise`\<`Output`\>

***

### $\_prepareContext()

> **$\_prepareContext**(`params?`, `ctx?`): [`ToolFuncContext`](../interfaces/ToolFuncContext.md)

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:1562

Method overloading for ToolFunc._prepareContext

#### Parameters

##### params?

`any`

##### ctx?

[`ToolFuncContext`](../interfaces/ToolFuncContext.md)

#### Returns

[`ToolFuncContext`](../interfaces/ToolFuncContext.md)

***

### $\_shouldIsolate()

> **$\_shouldIsolate**(`params?`, `ctx?`): `boolean`

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:1558

Method overloading for ToolFunc._shouldIsolate

#### Parameters

##### params?

`any`

##### ctx?

[`ToolFuncContext`](../interfaces/ToolFuncContext.md)

#### Returns

`boolean`

***

### $cleanMultiTaskAborter()

> **$cleanMultiTaskAborter**(`id`, `aborters`): `void`

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:1523

#### Parameters

##### id

[`AsyncTaskId`](../type-aliases/AsyncTaskId.md)

##### aborters

[`TaskAbortControllers`](../interfaces/TaskAbortControllers.md)

#### Returns

`void`

***

### $generateAsyncTaskId()

> **$generateAsyncTaskId**(`taskId?`, `aborters?`): [`AsyncTaskId`](../type-aliases/AsyncTaskId.md) \| `undefined`

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:1521

#### Parameters

##### taskId?

[`AsyncTaskId`](../type-aliases/AsyncTaskId.md)

##### aborters?

[`TaskAbortControllers`](../interfaces/TaskAbortControllers.md)

#### Returns

[`AsyncTaskId`](../type-aliases/AsyncTaskId.md) \| `undefined`

***

### abort()

> **abort**(`reason?`, `data?`): `void`

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:1554

#### Parameters

##### reason?

`string`

##### data?

`any`

#### Returns

`void`

***

### cleanTaskAborter()

> **cleanTaskAborter**(`aborter`, `taskId?`): `void`

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:1524

#### Parameters

##### aborter

[`TaskAbortController`](TaskAbortController.md)

##### taskId?

[`AsyncTaskId`](../type-aliases/AsyncTaskId.md)

#### Returns

`void`

***

### createAborter()

> **createAborter**(`params?`, `taskId?`, `raiseError?`, `ctx?`): [`TaskAbortController`](TaskAbortController.md)

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:1522

#### Parameters

##### params?

`any`

##### taskId?

[`AsyncTaskId`](../type-aliases/AsyncTaskId.md)

##### raiseError?

`boolean`

##### ctx?

[`ToolFuncContext`](../interfaces/ToolFuncContext.md)

#### Returns

[`TaskAbortController`](TaskAbortController.md)

***

### createTaskPromise()

> **createTaskPromise**\<`Output`\>(`runTask`, `params`, `options?`): [`TaskPromise`](../interfaces/TaskPromise.md)\<`Output`\>

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:1534

#### Type Parameters

##### Output

`Output` = `any`

#### Parameters

##### runTask

(`params`, `aborter`) => `Promise`\<`Output`\>

##### params

`Record`\<`string`, `any`\>

##### options?

###### raiseError?

`boolean`

###### taskId?

[`AsyncTaskId`](../type-aliases/AsyncTaskId.md)

#### Returns

[`TaskPromise`](../interfaces/TaskPromise.md)\<`Output`\>

***

### getRunningTask()

> **getRunningTask**(`taskId?`): [`TaskAbortController`](TaskAbortController.md) \| `undefined`

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:1518

#### Parameters

##### taskId?

[`AsyncTaskId`](../type-aliases/AsyncTaskId.md)

#### Returns

[`TaskAbortController`](TaskAbortController.md) \| `undefined`

***

### getRunningTaskCount()

> **getRunningTaskCount**(): `number`

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:1519

#### Returns

`number`

***

### getSemaphore()

> **getSemaphore**(`isReadyFn?`): `any`

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:1514

#### Parameters

##### isReadyFn?

[`SemaphoreIsReadyFuncType`](../type-aliases/SemaphoreIsReadyFuncType.md)

#### Returns

`any`

***

### hasAsyncFeature()

> **hasAsyncFeature**(`feature`): `boolean`

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:1516

#### Parameters

##### feature

[`AsyncFeatureBits`](../enumerations/AsyncFeatureBits.md)

#### Returns

`boolean`

***

### isAborted()

> **isAborted**(`taskId?`): `boolean`

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:1517

#### Parameters

##### taskId?

[`AsyncTaskId`](../type-aliases/AsyncTaskId.md)

#### Returns

`boolean`

***

### runAsyncCancelableTask()

> **runAsyncCancelableTask**\<`Output`\>(`params`, `runTask`, `options?`): [`TaskPromise`](../interfaces/TaskPromise.md)\<`Output`\>

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:1549

#### Type Parameters

##### Output

`Output` = `any`

#### Parameters

##### params

`Record`\<`string`, `any`\> \| `undefined`

##### runTask

(`params`, `aborter`) => `Promise`\<`Output`\>

##### options?

###### isReadyFn?

[`SemaphoreIsReadyFuncType`](../type-aliases/SemaphoreIsReadyFuncType.md)

###### raiseError?

`boolean`

###### taskId?

[`AsyncTaskId`](../type-aliases/AsyncTaskId.md)

#### Returns

[`TaskPromise`](../interfaces/TaskPromise.md)\<`Output`\>

***

### hasAsyncFeature()

> `static` **hasAsyncFeature**(`feature`): `boolean`

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:1515

#### Parameters

##### feature

[`AsyncFeatureBits`](../enumerations/AsyncFeatureBits.md)

#### Returns

`boolean`
