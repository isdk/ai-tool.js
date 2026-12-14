[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / MailboxClientTransport

# Class: MailboxClientTransport

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/transports.d.ts:129

所有传输协议 (Client/Server) 统一的基础能力接口。

## Extends

- [`ClientToolTransport`](ClientToolTransport.md)

## Constructors

### Constructor

> **new MailboxClientTransport**(`options`): `MailboxClientTransport`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/transports.d.ts:150

#### Parameters

##### options

[`MailboxClientTransportOptions`](../interfaces/MailboxClientTransportOptions.md)

#### Returns

`MailboxClientTransport`

#### Overrides

[`ClientToolTransport`](ClientToolTransport.md).[`constructor`](ClientToolTransport.md#constructor)

## Properties

### apiUrl

> **apiUrl**: `string`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:258

调用的基准 API 地点（URI）
必须能够支持处理如 scheme, hostname, port, 乃至 auth (user:pass)。
对于扁平协议，不必支持 path 路由（具体通过 header 进行）。

#### Inherited from

[`ClientToolTransport`](ClientToolTransport.md).[`apiUrl`](ClientToolTransport.md#apiurl)

***

### clientAddress

> `protected` **clientAddress**: `string`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/transports.d.ts:132

***

### isInternalMailbox

> `protected` **isInternalMailbox**: `boolean`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/transports.d.ts:149

***

### mailbox

> `protected` **mailbox**: `Mailbox`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/transports.d.ts:130

***

### manager

> **manager**: `RpcClientTransportManager`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:232

所属管理器引用

#### Inherited from

[`ClientToolTransport`](ClientToolTransport.md).[`manager`](ClientToolTransport.md#manager)

***

### options?

> `optional` **options?**: [`ClientToolTransportOptions`](../interfaces/ClientToolTransportOptions.md)

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:259

具体协议额外的配置或选项扩展

#### Inherited from

[`ClientToolTransport`](ClientToolTransport.md).[`options`](ClientToolTransport.md#options)

***

### pendingRequests

> `protected` **pendingRequests**: `Map`\<`string`, `PendingRequest`\>

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/transports.d.ts:133

***

### serverAddress

> `protected` **serverAddress**: `string`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/transports.d.ts:131

***

### subscription

> `protected` **subscription**: `Subscription` \| `null`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/transports.d.ts:140

已生效的订阅。类型不是 `any`：**异步化之后这个类型就是防线**。

`this.subscription = this.mailbox.subscribe(...)`（漏 `await`）在 `any` 下编译不报错，
只在 `stop()` 时炸一句 `unsubscribe is not a function`。写回真类型后同一句漏 await 直接编译不过。

***

### timeout

> `protected` **timeout**: `any`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/transports.d.ts:148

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

#### Inherited from

[`ClientToolTransport`](ClientToolTransport.md).[`apiRoot`](ClientToolTransport.md#apiroot)

## Methods

### \_fetch()

> **\_fetch**(`name`, `args?`, `act?`, `id?`, `fetchOptions?`): `Promise`\<`unknown`\>

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/transports.d.ts:158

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

`Promise`\<`unknown`\>

#### Overrides

[`ClientToolTransport`](ClientToolTransport.md).[`_fetch`](ClientToolTransport.md#_fetch)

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

#### Inherited from

[`ClientToolTransport`](ClientToolTransport.md).[`fetch`](ClientToolTransport.md#fetch)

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

#### Inherited from

[`ClientToolTransport`](ClientToolTransport.md).[`loadApis`](ClientToolTransport.md#loadapis)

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

#### Inherited from

[`ClientToolTransport`](ClientToolTransport.md).[`mount`](ClientToolTransport.md#mount)

***

### onResponse()

> `protected` **onResponse**(`message`): `void`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/transports.d.ts:152

#### Parameters

##### message

`MailMessage`

#### Returns

`void`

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

#### Inherited from

[`ClientToolTransport`](ClientToolTransport.md).[`pollTaskStatus`](ClientToolTransport.md#polltaskstatus)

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

[`ClientToolTransport`](ClientToolTransport.md).[`setApiUrl`](ClientToolTransport.md#setapiurl)

***

### start()

> **start**(): `Promise`\<`void`\>

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/transports.d.ts:151

#### Returns

`Promise`\<`void`\>

***

### stop()

> **stop**(): `Promise`\<`void`\>

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/transports.d.ts:160

#### Returns

`Promise`\<`void`\>

***

### timeoutValue()

> `protected` **timeoutValue**(): `number`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/transports.d.ts:157

构造时声明的默认超时（可以是数字，也可以是 `{ value }` 对象）。
`0` 是合法值，意思是「不要死线」（issue #8），不能退到 30000。

#### Returns

`number`

***

### toObject()

> **toObject**(`res`, `args?`): `Promise`\<`any`\>

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/transports.d.ts:159

#### Parameters

##### res

`any`

##### args?

`any`

#### Returns

`Promise`\<`any`\>

#### Overrides

[`ClientToolTransport`](ClientToolTransport.md).[`toObject`](ClientToolTransport.md#toobject)
