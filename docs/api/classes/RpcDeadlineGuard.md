[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / RpcDeadlineGuard

# Class: RpcDeadlineGuard

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1760

## File

双级死线控制器 (RpcDeadlineGuard)
统一管控服务端响应超时 (102) 与硬执行死线 (408/Signal Abort)

## Constructors

### Constructor

> **new RpcDeadlineGuard**(`timeoutMs`, `hooks?`, `hardTimeoutMs?`, `terminationGraceMs?`): `RpcDeadlineGuard`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1772

#### Parameters

##### timeoutMs

`number`

##### hooks?

[`RpcDeadlineHooks`](../interfaces/RpcDeadlineHooks.md)

##### hardTimeoutMs?

`number`

硬超时绝对值，若不提供则不开启硬超时处理

##### terminationGraceMs?

`number`

硬超时触发后报错延迟 (ms)

#### Returns

`RpcDeadlineGuard`

## Methods

### cancel()

> **cancel**(): `void`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1788

正常结束时清理所有定时器

#### Returns

`void`

***

### getPromise()

> **getPromise**(): `Promise`\<`never`\>

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1784

提供给外部进行 race 的原始 Promise

#### Returns

`Promise`\<`never`\>

***

### start()

> **start**(): `Promise`\<`never`\>

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1780

启动看门狗并返回可竞争的 Promise。

#### Returns

`Promise`\<`never`\>
