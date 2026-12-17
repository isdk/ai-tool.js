[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / ToolRpcContext

# Interface: ToolRpcContext

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:582

[V2 核心] 标准执行上下文接口

## Extends

- [`ToolFuncContext`](ToolFuncContext.md)

## Indexable

> \[`key`: `string`\]: `any`

Allows users to extend arbitrary properties.

## Properties

### act?

> `optional` **act?**: `string`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:590

操作名称

***

### binding?

> `optional` **binding?**: `"auto"` \| `"early"` \| `"late"`

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:133

The binding strategy for internal dependencies (runAsSync).
- 'early': Always use pre-bound instances from 'depends'.
- 'late': Always resolve from rootRegistry (forced polymorphism).
- 'auto': Use 'late' if rootRegistry shadows the dependency, else 'early' (Safe Default).

#### Inherited from

[`ToolFuncContext`](ToolFuncContext.md).[`binding`](ToolFuncContext.md#binding)

***

### dispatcher?

> `optional` **dispatcher?**: `any`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:586

***

### headers

> **headers**: `Record`\<`string`, `string` \| `number` \| `string`[] \| `undefined`\>

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:585

***

### identity?

> `optional` **identity?**: [`RpcIdentity`](RpcIdentity.md)

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:595

业务侧读身份的唯一入口：`ctx.identity?.id` / `ctx.identity?.attributes?.scopes`。
没装策略时是 undefined。不平铺 `ctx.tenantId` / `ctx.userId`（设计文档 §9）。

***

### inheritContext?

> `optional` **inheritContext?**: `boolean`

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:147

Whether to allow context inheritance/propagation in nested calls.
Defaults to true.

#### Inherited from

[`ToolFuncContext`](ToolFuncContext.md).[`inheritContext`](ToolFuncContext.md#inheritcontext)

***

### isolated?

> `optional` **isolated?**: `boolean`

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:140

Whether to enable independent execution scope.
If true, a temporary instance will be created via Object.create(this) to isolate concurrency.

#### Inherited from

[`ToolFuncContext`](ToolFuncContext.md).[`isolated`](ToolFuncContext.md#isolated)

***

### registry?

> `optional` **registry?**: `any`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:601

本次解析工具所用的注册表（分层解析后的那一层：前缀 claim → transport → dispatcher）。
内置发现工具 `rpcApis` 靠它列「这个前缀服务哪些工具」；业务工具要自省同一件事也读它，
不读 `ctx.dispatcher.registry`（那是全局的那一个，多前缀时会串）。

***

### reply?

> `optional` **reply?**: `any`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:604

***

### req?

> `optional` **req?**: `any`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:603

下方为协议底座元数据透传

***

### requestId

> **requestId**: `string`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:583

***

### resId?

> `optional` **resId?**: `string`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:588

资源唯一标识

***

### rootRegistry?

> `optional` **rootRegistry?**: *typeof* [`ToolFunc`](../classes/ToolFunc.md)

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:124

The entry-point registry class that initiated the call chain.
Used for late-binding dependency resolution in hierarchical registries.

#### Inherited from

[`ToolFuncContext`](ToolFuncContext.md).[`rootRegistry`](ToolFuncContext.md#rootregistry)

***

### signal?

> `optional` **signal?**: `AbortSignal`

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:153

Standard Web AbortSignal for propagating cancellation signals.

#### Inherited from

[`ToolFuncContext`](ToolFuncContext.md).[`signal`](ToolFuncContext.md#signal)

***

### traceId?

> `optional` **traceId?**: `string`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:584
