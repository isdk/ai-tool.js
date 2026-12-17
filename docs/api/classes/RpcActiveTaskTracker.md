[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / RpcActiveTaskTracker

# Class: RpcActiveTaskTracker

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1243

RpcActiveTaskTracker 负责管控挂起任务账本生命周期、ID 唯一性校验与全局心跳 (TTL) 扫描

## Constructors

### Constructor

> **new RpcActiveTaskTracker**(`ttlMs?`): `RpcActiveTaskTracker`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1250

#### Parameters

##### ttlMs?

`number`

默认 5 分钟 (300000ms)，超过此时间未被查询的心跳将被干掉。

#### Returns

`RpcActiveTaskTracker`

## Properties

### ttlMs

> `readonly` **ttlMs**: `number`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1244

## Methods

### add()

> **add**(`requestId`, `handle`): `void`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1254

登记新任务。包含 Request ID 唯一性校验。

#### Parameters

##### requestId

`string`

##### handle

[`RpcActiveTaskHandle`](RpcActiveTaskHandle.md)

#### Returns

`void`

***

### get()

> **get**(`requestId`): [`RpcActiveTaskHandle`](RpcActiveTaskHandle.md) \| `undefined`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1255

#### Parameters

##### requestId

`string`

#### Returns

[`RpcActiveTaskHandle`](RpcActiveTaskHandle.md) \| `undefined`

***

### remove()

> **remove**(`requestId`): `void`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1256

#### Parameters

##### requestId

`string`

#### Returns

`void`

***

### stop()

> **stop**(): `void`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1258

#### Returns

`void`
