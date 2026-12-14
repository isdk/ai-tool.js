[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / IServerToolTransport

# Interface: IServerToolTransport

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1502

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

### canStream?

> `optional` **canStream?**: `boolean`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1505

是否支持原生的流式传输 (如 HTTP 支持, Mailbox 通常不支持)

***

### dispatcher

> **dispatcher**: [`RpcServerDispatcher`](../classes/RpcServerDispatcher.md)

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1503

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

### getListenAddr()

> **getListenAddr**(): `string` \| `string`[]

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1525

本服务可被访问的地址（native address）。

对框架而言它是**不透明字符串**：只用作路由归属登记与底座复用的 map key，以及日志。
框架不解析、不校验、不预测 bind 冲突——地址语义归按 scheme 分派到的那个 transport
自己管（监听、port 0 后补全真实端口、要不要把回环写法规范化，都是它的事）。
真撞了，内核报 EADDRINUSE，fail fast。

默认就是 apiUrl。没有 URL 表示的 transport（unix socket、进程内总线）覆写它，
**返回一个字符串**即可（`unix:/run/ai.sock`、`mem://bus-a`），不需要任何 URI 工具。

#### Returns

`string` \| `string`[]

***

### getRaw()?

> `optional` **getRaw**(): `any`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1531

#### Returns

`any`

***

### getRoutes()

> **getRoutes**(): `string`[]

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1530

获取该实例声明负责的逻辑路由列表。
默认返回 ["/"] 表示接管该物理地址下的全量路径。

#### Returns

`string`[]

***

### start()

> **start**(`options?`): `Promise`\<`any`\>

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1509

启动物理监听

#### Parameters

##### options?

`any`

#### Returns

`Promise`\<`any`\>

#### Overrides

[`IToolTransport`](IToolTransport.md).[`start`](IToolTransport.md#start)

***

### stop()

> **stop**(`force?`): `Promise`\<`void`\>

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1513

停止物理监听

#### Parameters

##### force?

`boolean`

#### Returns

`Promise`\<`void`\>

#### Overrides

[`IToolTransport`](IToolTransport.md).[`stop`](IToolTransport.md#stop)
