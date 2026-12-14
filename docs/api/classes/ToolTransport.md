[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / ToolTransport

# Abstract Class: ToolTransport

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:229

所有传输协议 (Client/Server) 统一的基础能力接口。

## Extended by

- [`ClientToolTransport`](ClientToolTransport.md)
- [`ServerToolTransport`](ServerToolTransport.md)

## Implements

- [`IToolTransport`](../interfaces/IToolTransport.md)

## Constructors

### Constructor

> **new ToolTransport**(`options?`): `ToolTransport`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:233

#### Parameters

##### options?

[`ToolTransportOptions`](../interfaces/ToolTransportOptions.md)

#### Returns

`ToolTransport`

## Properties

### apiUrl

> **apiUrl**: `string`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:230

调用的基准 API 地点（URI）
必须能够支持处理如 scheme, hostname, port, 乃至 auth (user:pass)。
对于扁平协议，不必支持 path 路由（具体通过 header 进行）。

#### Implementation of

[`IToolTransport`](../interfaces/IToolTransport.md).[`apiUrl`](../interfaces/IToolTransport.md#apiurl)

***

### manager

> **manager**: `RpcClientTransportManager`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:232

所属管理器引用

#### Implementation of

[`IToolTransport`](../interfaces/IToolTransport.md).[`manager`](../interfaces/IToolTransport.md#manager)

***

### options?

> `optional` **options?**: [`ToolTransportOptions`](../interfaces/ToolTransportOptions.md)

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:231

具体协议额外的配置或选项扩展

#### Implementation of

[`IToolTransport`](../interfaces/IToolTransport.md).[`options`](../interfaces/IToolTransport.md#options)

## Methods

### setApiUrl()

> **setApiUrl**(`apiUrl`): `void`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:234

#### Parameters

##### apiUrl

`string`

#### Returns

`void`
