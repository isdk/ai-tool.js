[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / RpcActiveTaskHandle

# Class: RpcActiveTaskHandle

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1198

RpcActiveTaskHandle 负责单个活动任务的执行状态记录、结果缓存与清理策略判定

## Constructors

### Constructor

> **new RpcActiveTaskHandle**(`requestId`, `promise`, `aborter`, `isStream`, `onCleanup`, `retention?`, `maxRuntimeMs?`): `RpcActiveTaskHandle`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1224

#### Parameters

##### requestId

`string`

##### promise

`Promise`\<`any`\>

##### aborter

`AbortController`

##### isStream

`boolean`

##### onCleanup

() => `void`

##### retention?

[`RpcTaskRetention`](../type-aliases/RpcTaskRetention.md)

##### maxRuntimeMs?

`number`

#### Returns

`RpcActiveTaskHandle`

## Properties

### aborter

> `readonly` **aborter**: `AbortController`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1201

***

### completedAt?

> `optional` **completedAt?**: `number`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1209

任务完成时间戳

***

### error?

> `optional` **error?**: `any`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1213

任务错误对象

***

### fetchCount

> **fetchCount**: `number`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1215

任务被成功获取 (GET) 的次数

***

### isStream

> `readonly` **isStream**: `boolean`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1202

***

### lastAccessed

> **lastAccessed**: `number`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1205

最后一次被外部 (如心跳或状态查询) 访问的时间戳

***

### onCleanup

> `readonly` **onCleanup**: () => `void`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1203

#### Returns

`void`

***

### promise

> `readonly` **promise**: `Promise`\<`any`\>

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1200

***

### requestId

> `readonly` **requestId**: `string`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1199

***

### result?

> `optional` **result?**: `any`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1211

任务结果数据

***

### retention

> **retention**: [`RpcTaskRetentionConfig`](../interfaces/RpcTaskRetentionConfig.md)

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1217

任务保留策略

***

### status

> **status**: `"error"` \| `"aborted"` \| `"processing"` \| `"completed"`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1207

任务执行状态

***

### streamPending

> **streamPending**: `boolean`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1219

[流式专用] 标记流是否仍在传输中

## Methods

### abort()

> **abort**(`reason?`): `void`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1233

主动中止任务

#### Parameters

##### reason?

`any`

#### Returns

`void`

***

### markStreamFinished()

> **markStreamFinished**(): `void`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1227

#### Returns

`void`

***

### setOutputStream()

> **setOutputStream**(`stream`): `void`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1226

#### Parameters

##### stream

`ReadableStream`

#### Returns

`void`

***

### shouldCleanup()

> **shouldCleanup**(`now`): `boolean`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1238

判定当前任务是否符合清理条件

#### Parameters

##### now

`number`

当前时间戳 (由 Tracker 统一传入)

#### Returns

`boolean`

***

### touch()

> **touch**(): `void`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1231

刷新心跳 TTL

#### Returns

`void`
