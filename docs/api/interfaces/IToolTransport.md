[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / IToolTransport

# Interface: IToolTransport

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:200

所有传输协议 (Client/Server) 统一的基础能力接口。

## Extended by

- [`IClientToolTransport`](IClientToolTransport.md)
- [`IServerToolTransport`](IServerToolTransport.md)

## Indexable

> \[`name`: `string`\]: `any`

## Properties

### apiUrl

> **apiUrl**: `string`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:210

调用的基准 API 地点（URI）
必须能够支持处理如 scheme, hostname, port, 乃至 auth (user:pass)。
对于扁平协议，不必支持 path 路由（具体通过 header 进行）。

***

### manager?

> `optional` **manager?**: `RpcClientTransportManager`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:204

所属管理器引用

***

### options?

> `optional` **options?**: [`ToolTransportOptions`](ToolTransportOptions.md)

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:214

具体协议额外的配置或选项扩展

## Methods

### close()?

> `optional` **close**(): `void` \| `Promise`\<`void`\>

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:226

物理层关闭句柄 (可选)

#### Returns

`void` \| `Promise`\<`void`\>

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
