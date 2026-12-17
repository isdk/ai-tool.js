[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / RpcTransportManager

# Class: RpcTransportManager

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1898

RPC 传输管理器（服务端完整版）
继承了 RpcClientTransportManager 的客户端能力，额外增加了服务端生命周期管理、
路由归属登记和 SSRF 防护。

在 Node.js 环境中使用此类以保持完全的向后兼容。

## Extends

- `RpcClientTransportManager`

## Constructors

### Constructor

> **new RpcTransportManager**(): `RpcTransportManager`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1914

#### Returns

`RpcTransportManager`

#### Overrides

`RpcClientTransportManager.constructor`

## Properties

### transports

> `protected` **transports**: `Map`\<`string`, [`IToolTransport`](../interfaces/IToolTransport.md)\>

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:144

实例缓存: apiUrl -> Transport Instance

#### Inherited from

`RpcClientTransportManager.transports`

## Accessors

### instance

#### Get Signature

> **get** `static` **instance**(): `RpcTransportManager`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1918

获取全局单例

##### Returns

`RpcTransportManager`

#### Overrides

`RpcClientTransportManager.instance`

## Methods

### addRestrictedPattern()

> **addRestrictedPattern**(`pattern`): `void`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1967

动态添加受限模式

#### Parameters

##### pattern

`RestrictedPattern` \| `RestrictedPattern`[]

#### Returns

`void`

#### Overrides

`RpcClientTransportManager.addRestrictedPattern`

***

### ~~addServer()~~

> **addServer**(`transport`, `apiUrl?`): `void`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1939

#### Parameters

##### transport

[`IServerToolTransport`](../interfaces/IServerToolTransport.md)

##### apiUrl?

`string`

#### Returns

`void`

#### Deprecated

用 [registerServer](#registerserver)。`add` 的反义词不是 `release`，这一对动词本来就不
成对；`registerServer` / `unregisterServer` 与 transport 侧的 `registerRoutes` /
`unregisterRoutes` 同族。已发布过，所以保留一个版本的转发窗口。

***

### getClient()

> **getClient**(`apiUrl`, `options?`): [`IClientToolTransport`](../interfaces/IClientToolTransport.md)

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:173

获取或创建客户端传输实例

#### Parameters

##### apiUrl

`string`

##### options?

`any`

#### Returns

[`IClientToolTransport`](../interfaces/IClientToolTransport.md)

#### Inherited from

`RpcClientTransportManager.getClient`

***

### onRequestRejected()

> **onRequestRejected**(`request`, `err`): `void`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1986

审计钩子：被流水线拒掉的请求（身份策略 401、`validateRpcRequest` 的 SSRF/白名单 403、
寻址失败）都会到这里，默认 no-op，继承覆写（与 `validateRpcRequest` 同一套扩展方式）。

为什么单开一个钩子（issue #10）：`validateRpcRequest` 跑在身份判定**之后**，所以被 401
拒掉的请求根本走不到它——而拿 Manager 钩子当日志的部署，最想记的恰恰是这批失败尝试。
两者是不同的层：`validateRpcRequest` 是架构层策略（谁能调哪个 API），认证在身份策略。

`request` 可能是 `undefined`：连 `toRpcRequest` 都没成时没有归一化请求可交。
钩子自己报错不会掉响应（审计失败不该把 401 变成 500）。

#### Parameters

##### request

[`ToolRpcRequest`](../interfaces/ToolRpcRequest.md) \| `undefined`

##### err

`any`

#### Returns

`void`

***

### refreshServerRegistration()

> **refreshServerRegistration**(`transport`): `void`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1955

地址变了（`start({ port })` 改写、port 0 观测到真实端口）后按当前地址重登归属。
不重登就会把登记停在旧地址上：对真实底座漏报、对让出去的地址过报冲突。
新 key 上已有别人占同一前缀时同样报冲突（此时还没监听，比 EADDRINUSE 先一步）。

#### Parameters

##### transport

[`IServerToolTransport`](../interfaces/IServerToolTransport.md)

#### Returns

`void`

***

### register()

> **register**(`transport`, `apiUrl?`): `void`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1922

注册已有的传输实例（服务端版：额外识别并管理服务端实例）

#### Parameters

##### transport

[`IToolTransport`](../interfaces/IToolTransport.md)

##### apiUrl?

`string`

#### Returns

`void`

#### Overrides

`RpcClientTransportManager.register`

***

### registerServer()

> **registerServer**(`transport`, `apiUrl?`): `void`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1933

注册并管理服务端传输实例（登记到路由归属表 + 转给 `register()`）。
会检查声明身份与逻辑路由是否已被别人占（撞了抛 `Routing Conflict`）。

key 就是 transport 自报的地址（`getListenAddr()`），**不透明字符串直接相等**：
同一个 key 就是同一个底座。Manager 不解析、不校验、不规范化地址。
不再做包含关系合并（以前 `samePhysicalBase` 判定通配覆盖具体 host）：那个关系
非传递（A~B、A~C 却 B!~C），先把 A 归入 B 桶后 C 就再也看不到 A → 漏报；
又把两个不同 host 塌成一个底座 → 误报。真撞了内核会报 EADDRINUSE，fail fast。

#### Parameters

##### transport

[`IServerToolTransport`](../interfaces/IServerToolTransport.md)

##### apiUrl?

`string`

#### Returns

`void`

***

### startAll()

> **startAll**(`options?`): `Promise`\<`any`[]\>

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1959

启动所有托管的服务端传输实例

#### Parameters

##### options?

`any`

#### Returns

`Promise`\<`any`[]\>

***

### stopAll()

> **stopAll**(`force?`): `Promise`\<`void`\>

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1963

停止所有托管的传输实例 (包括客户端连接池回收与服务端监听关闭)

#### Parameters

##### force?

`boolean`

#### Returns

`Promise`\<`void`\>

#### Overrides

`RpcClientTransportManager.stopAll`

***

### unregisterServer()

> **unregisterServer**(`transport`): `void`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1949

注销一个服务端实例登记的路由归属（stop 时由 transport 调用）。
空桶一并删掉，否则归属表只长不消。

#### Parameters

##### transport

[`IServerToolTransport`](../interfaces/IServerToolTransport.md)

#### Returns

`void`

***

### validateRpcRequest()

> **validateRpcRequest**(`request`): `void`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1974

架构级策略校验 - 在请求进入调度器前执行
默认执行 SSRF 防御校验。可通过继承并重写此方法来扩展自定义策略。

#### Parameters

##### request

[`ToolRpcRequest`](../interfaces/ToolRpcRequest.md)

归一化的 RPC 请求对象

#### Returns

`void`

#### Overrides

`RpcClientTransportManager.validateRpcRequest`

***

### bindScheme()

> `static` **bindScheme**(`schemes`, `transportClass?`): `void`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:156

绑定 URL Scheme 到具体的传输实现类

#### Parameters

##### schemes

`string` \| `string`[] \| ((`scheme`) => `any`)

单个或多个 Scheme (如 'http', 'wechat')，或动态解析器函数

##### transportClass?

`any`

当 schemes 为字符串或数组时对应的实现类

#### Returns

`void`

#### Inherited from

`RpcClientTransportManager.bindScheme`

***

### clearSchemes()

> `static` **clearSchemes**(`scheme?`): `void`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:165

清空所有静态注册的 Schemes (主要用于测试清理)

#### Parameters

##### scheme?

`string`

可选，仅清除指定 scheme

#### Returns

`void`

#### Inherited from

`RpcClientTransportManager.clearSchemes`

***

### ~~registerProtocol()~~

> `static` **registerProtocol**(`scheme`, `transportClass`): `void`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:160

#### Parameters

##### scheme

`string`

##### transportClass

`any`

#### Returns

`void`

#### Deprecated

使用 bindScheme 代替

#### Inherited from

`RpcClientTransportManager.registerProtocol`
