[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / IClientToolTransport

# Interface: IClientToolTransport

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:247

所有传输协议 (Client/Server) 统一的基础能力接口。

## Extends

- [`IToolTransport`](IToolTransport.md)

## Indexable

> \[`name`: `string`\]: `any`

## Properties

### apiUrl

> **apiUrl**: `string`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:210

调用的基准 API 地点（URI）
必须能够支持处理如 scheme, hostname, port, 乃至 auth (user:pass)。
对于扁平协议，不必支持 path 路由（具体通过 header 进行）。

#### Inherited from

[`IToolTransport`](IToolTransport.md).[`apiUrl`](IToolTransport.md#apiurl)

***

### manager?

> `optional` **manager?**: `RpcClientTransportManager`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:204

所属管理器引用

#### Inherited from

[`IToolTransport`](IToolTransport.md).[`manager`](IToolTransport.md#manager)

***

### options?

> `optional` **options?**: [`ToolTransportOptions`](ToolTransportOptions.md)

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:214

具体协议额外的配置或选项扩展

#### Inherited from

[`IToolTransport`](IToolTransport.md).[`options`](IToolTransport.md#options)

## Methods

### close()?

> `optional` **close**(): `void` \| `Promise`\<`void`\>

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:226

物理层关闭句柄 (可选)

#### Returns

`void` \| `Promise`\<`void`\>

#### Inherited from

[`IToolTransport`](IToolTransport.md).[`close`](IToolTransport.md#close)

***

### fetch()

> **fetch**(`name`, `args?`, `act?`, `subName?`, `options?`, `toolTimeout?`): `any`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:254

#### Parameters

##### name

`string`

##### args?

`any`

##### act?

`string`

##### subName?

`any`

##### options?

`any`

##### toolTimeout?

`any`

#### Returns

`any`

***

### loadApis()

> **loadApis**(`options?`): `Promise`\<[`Funcs`](Funcs.md)\>

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:253

拉取服务端的工具清单（打的是发现端点——框架自有的一个内置 API）。
服务端装了身份策略且要求它认证时，凭证从 `options.headers` 带（`ClientTools.loadFrom()`
会把类级 `fetchOptions` 合进来）；被拒时抛带 `code` / `status` 的 RPC 错误。

#### Parameters

##### options?

`any`

#### Returns

`Promise`\<[`Funcs`](Funcs.md)\>

***

### start()?

> `optional` **start**(`options?`): `Promise`\<`any`\>

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:218

启动服务 (仅服务端有效)

#### Parameters

##### options?

`any`

#### Returns

`Promise`\<`any`\>

#### Inherited from

[`IToolTransport`](IToolTransport.md).[`start`](IToolTransport.md#start)

***

### stop()?

> `optional` **stop**(`force?`): `Promise`\<`void`\>

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:222

停止服务或回收资源

#### Parameters

##### force?

`boolean`

#### Returns

`Promise`\<`void`\>

#### Inherited from

[`IToolTransport`](IToolTransport.md).[`stop`](IToolTransport.md#stop)
