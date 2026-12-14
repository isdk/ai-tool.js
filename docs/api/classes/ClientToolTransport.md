[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / ClientToolTransport

# Abstract Class: ClientToolTransport

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:257

所有传输协议 (Client/Server) 统一的基础能力接口。

## Extends

- [`ToolTransport`](ToolTransport.md)

## Extended by

- [`HttpClientToolTransport`](HttpClientToolTransport.md)
- [`MailboxClientTransport`](MailboxClientTransport.md)

## Implements

- [`IClientToolTransport`](../interfaces/IClientToolTransport.md)

## Constructors

### Constructor

> **new ClientToolTransport**(`apiUrl`, `options?`): `ClientToolTransport`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:260

#### Parameters

##### apiUrl

`string`

##### options?

[`ClientToolTransportOptions`](../interfaces/ClientToolTransportOptions.md)

#### Returns

`ClientToolTransport`

#### Overrides

[`ToolTransport`](ToolTransport.md).[`constructor`](ToolTransport.md#constructor)

## Properties

### apiUrl

> **apiUrl**: `string`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:258

调用的基准 API 地点（URI）
必须能够支持处理如 scheme, hostname, port, 乃至 auth (user:pass)。
对于扁平协议，不必支持 path 路由（具体通过 header 进行）。

#### Implementation of

[`IClientToolTransport`](../interfaces/IClientToolTransport.md).[`apiUrl`](../interfaces/IClientToolTransport.md#apiurl)

#### Overrides

[`ToolTransport`](ToolTransport.md).[`apiUrl`](ToolTransport.md#apiurl)

***

### manager

> **manager**: `RpcClientTransportManager`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:232

所属管理器引用

#### Implementation of

[`IClientToolTransport`](../interfaces/IClientToolTransport.md).[`manager`](../interfaces/IClientToolTransport.md#manager)

#### Inherited from

[`ToolTransport`](ToolTransport.md).[`manager`](ToolTransport.md#manager)

***

### options?

> `optional` **options?**: [`ClientToolTransportOptions`](../interfaces/ClientToolTransportOptions.md)

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:259

具体协议额外的配置或选项扩展

#### Implementation of

[`IClientToolTransport`](../interfaces/IClientToolTransport.md).[`options`](../interfaces/IClientToolTransport.md#options)

#### Overrides

[`ToolTransport`](ToolTransport.md).[`options`](ToolTransport.md#options)

## Accessors

### apiRoot

#### Get Signature

> **get** **apiRoot**(): `string`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:262

##### Deprecated

use apiUrl instead

##### Returns

`string`

#### Set Signature

> **set** **apiRoot**(`val`): `void`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:264

##### Deprecated

use apiUrl instead

##### Parameters

###### val

`string`

##### Returns

`void`

## Methods

### \_fetch()

> `abstract` **\_fetch**(`name`, `args?`, `act?`, `id?`, `fetchOptions?`): `any`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:309

#### Parameters

##### name

`string`

##### args?

`any`

##### act?

`string`

##### id?

`any`

##### fetchOptions?

`any`

#### Returns

`any`

***

### fetch()

> **fetch**(`name`, `args?`, `act?`, `subName?`, `fetchOptions?`, `toolTimeout?`): `Promise`\<`any`\>

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:286

#### Parameters

##### name

`string`

##### args?

`any`

##### act?

`string`

##### subName?

`any`

##### fetchOptions?

`any`

##### toolTimeout?

`any`

#### Returns

`Promise`\<`any`\>

#### Implementation of

[`IClientToolTransport`](../interfaces/IClientToolTransport.md).[`fetch`](../interfaces/IClientToolTransport.md#fetch)

***

### loadApis()

> **loadApis**(`options?`): `Promise`\<[`Funcs`](../interfaces/Funcs.md)\>

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:285

发现端点：调内置工具 `rpcApis`（与业务调用同一个寻址、同一条管道）。
认证需求由服务端的身份策略定，凭证走 `fetchOptions.headers`。

发不出保留 id 情（旧服务端把 `rpcApis` 当普通工具，报 404）就退到旧写法：
空工具名 = GET 前缀根。两边都能拉到清单，不需要服务端两边都改。

#### Parameters

##### options?

`any`

#### Returns

`Promise`\<[`Funcs`](../interfaces/Funcs.md)\>

#### Implementation of

[`IClientToolTransport`](../interfaces/IClientToolTransport.md).[`loadApis`](../interfaces/IClientToolTransport.md#loadapis)

***

### ~~mount()~~

> **mount**(`toolsClass`): `void`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:277

Mounts the transport to a tools class, setting the default apiUrl for that class.

#### Parameters

##### toolsClass

`any`

The tools class (e.g., ClientTools) to mount to.

#### Returns

`void`

#### Deprecated

它现在只做一件事：把本 transport 的 `apiUrl` 写到类上。直接写就行：
  `RpcClientTransportManager.instance.register(transport)`（按地址登记通道），
  `MyClientTools.apiUrl = transport.apiUrl`（地址在类上）。
  只有地址时连 register 都不用：`MyClientTools.apiUrl = apiUrl` 后，
  `getClient(apiUrl)` 会按 scheme 自建 transport。
  废弃理由同 `ClientTools.setTransport`：往类上挂 transport 会让多个后端互相覆盖。

***

### pollTaskStatus()

> **pollTaskStatus**(`taskId`, `parentFetchOptions?`): `Promise`\<`any`\>

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:308

模块化复用的轮询探查接口

#### Parameters

##### taskId

`string`

##### parentFetchOptions?

`any`

#### Returns

`Promise`\<`any`\>

***

### setApiUrl()

> **setApiUrl**(`apiUrl`): `void`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:234

#### Parameters

##### apiUrl

`string`

#### Returns

`void`

#### Inherited from

[`ToolTransport`](ToolTransport.md).[`setApiUrl`](ToolTransport.md#setapiurl)

***

### toObject()

> `abstract` **toObject**(`res`, `args?`): `any`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:310

#### Parameters

##### res

`any`

##### args?

`any`

#### Returns

`any`
