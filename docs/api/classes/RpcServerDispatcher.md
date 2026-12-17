[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / RpcServerDispatcher

# Class: RpcServerDispatcher

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1289

集中式 RPC 请求分发器。
负责将标准化的 ToolRpcRequest 路由到注册表中的工具函数。

## Constructors

### Constructor

> **new RpcServerDispatcher**(`options?`): `RpcServerDispatcher`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1305

#### Parameters

##### options?

###### compat?

`RpcCompatOptions`

###### globalTimeout?

`number`

###### maxTaskRuntimeMs?

`number`

###### registry?

`any`

###### terminationGraceMs?

`number`

###### tracker?

[`RpcActiveTaskTracker`](RpcActiveTaskTracker.md)

#### Returns

`RpcServerDispatcher`

## Properties

### compat

> **compat**: `RpcCompatOptions`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1300

兼容性配置

***

### globalTimeout

> **globalTimeout**: `number`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1298

默认全局超时时间 (ms)

***

### maxTaskRuntimeMs

> **maxTaskRuntimeMs**: `number`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1304

全局任务执行硬死线 (ms)，防止后台任务永久运行。默认 1 小时

***

### registry

> **registry**: `any`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1292

工具/函数注册表，通常挂载 ServerTools

***

### terminationGraceMs

> **terminationGraceMs**: `number`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1302

硬超时后的清理宽限期 (ms)

***

### tracker

> **tracker**: [`RpcActiveTaskTracker`](RpcActiveTaskTracker.md)

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1296

活动任务跟踪器，用于长任务状态管理

## Accessors

### instance

#### Get Signature

> **get** `static` **instance**(): `RpcServerDispatcher`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1326

##### Returns

`RpcServerDispatcher`

## Methods

### dispatch()

> **dispatch**(`request`, `registry?`): `Promise`\<[`ToolRpcResponse`](../interfaces/ToolRpcResponse.md)\>

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1332

分发请求。

#### Parameters

##### request

[`ToolRpcRequest`](../interfaces/ToolRpcRequest.md)

归一化的 RPC 请求对象

##### registry?

`any`

可选的替代注册表 (用于多路由挂载场景)

#### Returns

`Promise`\<[`ToolRpcResponse`](../interfaces/ToolRpcResponse.md)\>

***

### getSystemTool()

> **getSystemTool**(`toolId`): `any`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1318

查框架保留工具（`rpcTask` / `rpcApis` 这类）。
注册表按「前缀 claim → transport → dispatcher → 系统」分层解析时用得到它，
所以系统层不能只留在私有 Map 里。

#### Parameters

##### toolId

`string`

#### Returns

`any`

***

### handleError()

> **handleError**(`request`, `err`): [`ToolRpcResponse`](../interfaces/ToolRpcResponse.md)

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1378

#### Parameters

##### request

[`ToolRpcRequest`](../interfaces/ToolRpcRequest.md)

##### err

`any`

#### Returns

[`ToolRpcResponse`](../interfaces/ToolRpcResponse.md)

***

### setSystemTool()

> **setSystemTool**(`toolId`, `tool`): `void`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1325

注册/替换一个框架保留工具（对所有走这个 dispatcher 的服务生效）。

注意解析顺序：业务注册表**优先于**系统注册表，所以第三方在自己 registry 里
注册同名 id（含 `rpcApis`）就会覆盖内置实现——这是有意的扩展点，不是 bug。

#### Parameters

##### toolId

`string`

##### tool

`any`

#### Returns

`void`
