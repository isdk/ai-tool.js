[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / HttpServerToolTransport

# Class: HttpServerToolTransport

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/transports.d.ts:15

HTTP 服务端传输协议。
支持在同一物理端口上通过 URL Path 挂载多个逻辑 Transport 实例。

## Extends

- [`ServerToolTransport`](ServerToolTransport.md)

## Constructors

### Constructor

> **new HttpServerToolTransport**(`options?`): `HttpServerToolTransport`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/transports.d.ts:26

#### Parameters

##### options?

[`HttpServerToolTransportOptions`](../interfaces/HttpServerToolTransportOptions.md)

#### Returns

`HttpServerToolTransport`

#### Overrides

[`ServerToolTransport`](ServerToolTransport.md).[`constructor`](ServerToolTransport.md#constructor)

## Properties

### apiUrl

> **apiUrl**: `string`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1534

调用的基准 API 地点（URI）
必须能够支持处理如 scheme, hostname, port, 乃至 auth (user:pass)。
对于扁平协议，不必支持 path 路由（具体通过 header 进行）。

#### Inherited from

[`ServerToolTransport`](ServerToolTransport.md).[`apiUrl`](ServerToolTransport.md#apiurl)

***

### canStream

> **canStream**: `boolean`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1537

是否支持原生的流式传输 (如 HTTP 支持, Mailbox 通常不支持)

#### Inherited from

[`ServerToolTransport`](ServerToolTransport.md).[`canStream`](ServerToolTransport.md#canstream)

***

### credentialReader?

> `protected` `optional` **credentialReader?**: [`RpcCredentialReader`](../type-aliases/RpcCredentialReader.md)\<`any`\>

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1541

凭证取法；缺省读 `authorization`。

#### Inherited from

[`ServerToolTransport`](ServerToolTransport.md).[`credentialReader`](ServerToolTransport.md#credentialreader)

***

### dispatcher

> **dispatcher**: [`RpcServerDispatcher`](RpcServerDispatcher.md)

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1536

#### Inherited from

[`ServerToolTransport`](ServerToolTransport.md).[`dispatcher`](ServerToolTransport.md#dispatcher)

***

### identity?

> `protected` `optional` **identity?**: [`RpcIdentityPolicy`](../interfaces/RpcIdentityPolicy.md)\<`any`\>

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1539

身份策略；undefined = 未装，请求流水线不碰身份。

#### Inherited from

[`ServerToolTransport`](ServerToolTransport.md).[`identity`](ServerToolTransport.md#identity)

***

### manager

> **manager**: `RpcClientTransportManager`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:232

所属管理器引用

#### Inherited from

[`ServerToolTransport`](ServerToolTransport.md).[`manager`](ServerToolTransport.md#manager)

***

### options?

> `optional` **options?**: [`ServerToolTransportOptions`](../interfaces/ServerToolTransportOptions.md)

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1535

具体协议额外的配置或选项扩展

#### Inherited from

[`ServerToolTransport`](ServerToolTransport.md).[`options`](ServerToolTransport.md#options)

***

### routeClaims

> `protected` **routeClaims**: `Map`\<`string`, [`RouteClaim`](../interfaces/RouteClaim.md)\>

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1630

prefix -> 逻辑路由声明。多前缀 / 多注册表共用同一份簿记。

#### Inherited from

[`ServerToolTransport`](ServerToolTransport.md).[`routeClaims`](ServerToolTransport.md#routeclaims)

***

### routeTable

> `protected` **routeTable**: `Map`\<`string`, [`RouteEntry`](../interfaces/RouteEntry.md)[]\>

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1632

prefix -> 该前缀的路由表条目（前缀内路径 → 工具寻址）。内置发现端点就在里面。

#### Inherited from

[`ServerToolTransport`](ServerToolTransport.md).[`routeTable`](ServerToolTransport.md#routetable)

***

### strictTrailingSlash

> `protected` **strictTrailingSlash**: `boolean`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1699

`/foo` 与 `/foo/` 是否算两条路由。默认 false（等价）；置 true 后声明与匹配
都保留尾斜杠。每个实例声明时必须一致，否则 claim key 与匹配 key 会错位。

#### Inherited from

[`ServerToolTransport`](ServerToolTransport.md).[`strictTrailingSlash`](ServerToolTransport.md#stricttrailingslash)

## Methods

### \_start()

> **\_start**(`options?`): `Promise`\<`void`\>

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/transports.d.ts:90

启动物理监听（支持复用）

#### Parameters

##### options?

[`BindOptions`](../interfaces/BindOptions.md)

#### Returns

`Promise`\<`void`\>

#### Overrides

[`ServerToolTransport`](ServerToolTransport.md).[`_start`](ServerToolTransport.md#_start)

***

### ~~addDiscoveryHandler()~~

> **addDiscoveryHandler**(`apiUrl`, `handler`, `options?`): `void`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/transports.d.ts:76

#### Parameters

##### apiUrl

`string`

##### handler

() => `any`

##### options?

[`RouteClaimOptions`](../interfaces/RouteClaimOptions.md)

#### Returns

`void`

#### Deprecated

发现端点已由内置工具 `rpcApis` 接管；只有要自定义该前缀列什么时才需要它。
迁移提示进程级只打一次（`warnDiscoveryDeprecated`）。

#### Overrides

[`ServerToolTransport`](ServerToolTransport.md).[`addDiscoveryHandler`](ServerToolTransport.md#adddiscoveryhandler)

***

### addRoute()

> **addRoute**(`apiUrl`, `entry`): `void`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1658

声明一条路由：把前缀内的一个路径（可附 method / act 条件）映射到一个工具 id。

这是内置发现端点用的同一个入口（第三方没有特殊通道，也没有特殊限制）：
`addRoute('/api', { path: '/', when: { method: 'GET' }, toolId: 'myRoot' })`
就把「GET /api」换到自己工具上。

路径写 `''` 与 `'/'` 同义（都归一为前缀根）；`/x` 与 `/x/` 默认同义
（`strictTrailingSlash: true` 才分成两条）。命中条件不写就是该路径上任何请求都算。

#### Parameters

##### apiUrl

`string`

##### entry

[`RouteEntry`](../interfaces/RouteEntry.md)

#### Returns

`void`

#### Inherited from

[`ServerToolTransport`](ServerToolTransport.md).[`addRoute`](ServerToolTransport.md#addroute)

***

### addRpcHandler()

> **addRpcHandler**(`apiUrl`, `options?`): `void`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/transports.d.ts:77

#### Parameters

##### apiUrl

`string`

##### options?

[`RouteClaimOptions`](../interfaces/RouteClaimOptions.md)

#### Returns

`void`

#### Overrides

[`ServerToolTransport`](ServerToolTransport.md).[`addRpcHandler`](ServerToolTransport.md#addrpchandler)

***

### builtinRouteEntries()

> `protected` **builtinRouteEntries**(): [`RouteEntry`](../interfaces/RouteEntry.md)[]

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1643

每个被声明的前缀自带的内置路由行——发现端点。

三行而不是两行，是因为两种 transport 的「怎么算发现请求」不同，而它们互不命中：
- HTTP：`GET <前缀根>`（`when.method`）；客户端 `loadApis()` 会带 `act: 'get'`，
  所以 `when.act` 那两行也命中同一工具，只是赋的 act 不同（无 `resId` 时都是列全量）。
- Mailbox：没有 method，只有 `act: 'list' | 'get'` 且无 `toolId` 才是发现请求。

它们不是特权开关，就是表里的普通行：第三方用同一个 `addRoute()` 写同一路径同条件就能换掉。

#### Returns

[`RouteEntry`](../interfaces/RouteEntry.md)[]

#### Inherited from

[`ServerToolTransport`](ServerToolTransport.md).[`builtinRouteEntries`](ServerToolTransport.md#builtinrouteentries)

***

### claimRoute()

> `protected` **claimRoute**(`apiUrl`, `kind`, `options?`): [`RouteClaim`](../interfaces/RouteClaim.md) \| `null`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1706

声明一条逻辑路由，并合并 registry / discoveryHandler。

返回 claim 表示子类需要注册对应的物理路由；返回 null 表示该
(prefix, kind) 已声明过——逻辑信息已更新，物理路由无需（也不应）重复注册。

#### Parameters

##### apiUrl

`string`

##### kind

`"rpc"` \| `"discovery"`

##### options?

[`RouteClaimOptions`](../interfaces/RouteClaimOptions.md)

#### Returns

[`RouteClaim`](../interfaces/RouteClaim.md) \| `null`

#### Inherited from

[`ServerToolTransport`](ServerToolTransport.md).[`claimRoute`](ServerToolTransport.md#claimroute)

***

### defaultBindOptions()

> `protected` **defaultBindOptions**(): [`BindOptions`](../interfaces/BindOptions.md)

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/transports.d.ts:54

`_start()` 在调用方未声明时的监听默认值（必须与那里一致）。apiUrl 是裸 path
前缀时，它决定了能不能造出底座 URI：否则 `http://h:3000` 与 `/api`（也监听
3000）会各自建一个 server，第二个必 EADDRINUSE。

#### Returns

[`BindOptions`](../interfaces/BindOptions.md)

***

### discoveryTool()

> `protected` **discoveryTool**(`handler`): `any`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1620

把旧的 `addDiscoveryHandler` 处理器包成一个工具（不声明自己的超时，与内置 `rpcApis`
一致：它受 `globalTimeout` 管，没有豁免，见 issue #8）。
返回值带 `toJSON()` 就调它（`mount` 传的就是 `() => serverTools.toJSON()`，
Mailbox 旧行为也会做这一步归一）。

#### Parameters

##### handler

() => `any`

#### Returns

`any`

#### Inherited from

[`ServerToolTransport`](ServerToolTransport.md).[`discoveryTool`](ServerToolTransport.md#discoverytool)

***

### emptyRouteTableHint()

> `protected` **emptyRouteTableHint**(): `string`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1672

寻址落空时的下一步提示（issue #5）。

空表时那句 `Missing routing information: rpc-fn header or valid URL Path` 会让人去改 URL，
而真正的问题是**这个 transport 还没声明任何前缀**（`addRpcHandler` / `addRoute`）——
内置发现端点也只在有前缀之后才存在。错误要说清这一步。

#### Returns

`string`

#### Inherited from

[`ServerToolTransport`](ServerToolTransport.md).[`emptyRouteTableHint`](ServerToolTransport.md#emptyroutetablehint)

***

### getListenAddr()

> **getListenAddr**(): `string`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/transports.d.ts:41

本服务可被访问的地址（`http://localhost:3000`、`unix:/run/x.sock`）。
监听前是声明值（apiUrl + `start({ host, port, path })`），监听后是真实底座
（port 0 时只有内核知道端口）。同时也是底座池 key 与归属登记 key。

地址语义全在本 transport 里：基类只把地址当不透明字符串。
不把非回环 host 塌成通配——以前会把 `http://a.example:8080` 改写成 `http://*:8080`，
于是两个不同 host 同端口直接报路由冲突：那是拿预测代替内核的答复，还把 vhost 判死了。
现在 key 就是那个 authority：不相等就各自 listen，真撞了 EADDRINUSE 自会报。

#### Returns

`string`

#### Overrides

[`ServerToolTransport`](ServerToolTransport.md).[`getListenAddr`](ServerToolTransport.md#getlistenaddr)

***

### getRaw()

> **getRaw**(): `Server`\<*typeof* `IncomingMessage`, *typeof* `ServerResponse`\> \| `undefined`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/transports.d.ts:110

#### Returns

`Server`\<*typeof* `IncomingMessage`, *typeof* `ServerResponse`\> \| `undefined`

#### Overrides

[`ServerToolTransport`](ServerToolTransport.md).[`getRaw`](ServerToolTransport.md#getraw)

***

### getRoutes()

> **getRoutes**(): `string`[]

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1553

该实例声明负责的逻辑路由：每个前缀一条（归一化，无尾斜杠）。
尚未声明任何路由时返回 ['/']，即接管该物理地址下的全量路径。
需要前缀匹配形式（补尾斜杠）的后端请用 toMatchPrefix()。

#### Returns

`string`[]

#### Inherited from

[`ServerToolTransport`](ServerToolTransport.md).[`getRoutes`](ServerToolTransport.md#getroutes)

***

### getRouteTable()

> **getRouteTable**(): [`RouteEntry`](../interfaces/RouteEntry.md) & `object`[]

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1660

当前路由表（含内置行），按前缀展开。适配器可以拿它去自己框架里原生注册。

#### Returns

[`RouteEntry`](../interfaces/RouteEntry.md) & `object`[]

#### Inherited from

[`ServerToolTransport`](ServerToolTransport.md).[`getRouteTable`](ServerToolTransport.md#getroutetable)

***

### hasRouteEntries()

> `protected` **hasRouteEntries**(): `boolean`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1664

路由表里有没有任何条目。空表 = 这个 transport 一个前缀都没声明，寻址不可能命中。

#### Returns

`boolean`

#### Inherited from

[`ServerToolTransport`](ServerToolTransport.md).[`hasRouteEntries`](ServerToolTransport.md#hasrouteentries)

***

### matchedPrefix()

> `protected` **matchedPrefix**(`rpcReq`): `string` \| `undefined`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/transports.d.ts:84

基类只能从 apiUrl 反推命中前缀；HTTP 在物理分发阶段已经算过（`HTTP_CLAIM`），
直接取它，不让注册表分层与路由表再各做一最长匹配（两侧规则不一致就会列错工具）。

#### Parameters

##### rpcReq

[`ToolRpcRequest`](../interfaces/ToolRpcRequest.md)

#### Returns

`string` \| `undefined`

#### Overrides

[`ServerToolTransport`](ServerToolTransport.md).[`matchedPrefix`](ServerToolTransport.md#matchedprefix)

***

### matchRouteEntry()

> `protected` **matchRouteEntry**(`prefix`, `input`): [`RouteEntry`](../interfaces/RouteEntry.md) \| `undefined`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1682

查路由表：本次请求在该前缀内命中哪条声明。
按声明顺序取第一条命中（内置行先铺，所以第三方同 key 的声明会替换它，而不是被它抢）。

入参路径先过一遍归一化再比：表里的行是**编码态**（`addRoute` 存的就是
`normalizeRoutePath().path`），而 HTTP 递过来的是按段解码后的值（`/中/api`、`/a b`）。
不归一就会漏配：工具名里有空格 / 非 ASCII / 需要转义的字符时，声明在表里的路由永远命不中。
归一化幂等，所以已经归一过的入参（Mailbox 的 `'/'`）不受影响。

#### Parameters

##### prefix

`string`

##### input

[`RouteMatchInput`](../interfaces/RouteMatchInput.md)

#### Returns

[`RouteEntry`](../interfaces/RouteEntry.md) \| `undefined`

#### Inherited from

[`ServerToolTransport`](ServerToolTransport.md).[`matchRouteEntry`](ServerToolTransport.md#matchrouteentry)

***

### normalizeHeaders()

> `protected` **normalizeHeaders**(`rawReq`): `Record`\<`string`, `string`\>

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/transports.d.ts:104

header 归一化：数组拼接、去 undefined。业务流水线与内置端点的身份判定共用。

#### Parameters

##### rawReq

`IncomingMessage`

#### Returns

`Record`\<`string`, `string`\>

***

### onDuplicateRoute()

> `protected` **onDuplicateRoute**(`prefix`, `kind`): `never`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1712

重复声明同一前缀同类路由时的钩子（remount: 'throw'）。
基类抛出通用错误；自带路由表的后端（如 Fastify/find-my-way）可覆写为
触发框架原生的重复路由错误。

#### Parameters

##### prefix

`string`

##### kind

`"rpc"` \| `"discovery"`

#### Returns

`never`

#### Inherited from

[`ServerToolTransport`](ServerToolTransport.md).[`onDuplicateRoute`](ServerToolTransport.md#onduplicateroute)

***

### processIncomingCall()

> `protected` **processIncomingCall**(`rawReq`, `rawRes`, `registry?`): `Promise`\<`void`\>

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1573

Template Method：处理物理请求流水线。
下层具体协议收到请求后，将其转化为内部结构，送入 Dispatcher 并写回。

#### Parameters

##### rawReq

`any`

##### rawRes

`any`

##### registry?

`any`

#### Returns

`Promise`\<`void`\>

#### Inherited from

[`ServerToolTransport`](ServerToolTransport.md).[`processIncomingCall`](ServerToolTransport.md#processincomingcall)

***

### registerRoutes()

> `protected` **registerRoutes**(): `void`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1563

把本实例当前的「地址 → 它负责的逻辑路由」登记到 Manager 的路由归属表上。
地址变了（`start({ port })` 改写、`port: 0` 观测到真实端口）就重登一次，
否则登记停在旧地址上：对真实地址漏报、对让出去的地址过报冲突。
每次重算声明地址，不累加。Manager 没有归属表（客户端 manager）时静默跳过。

地址的内容框架不看：同一个 key 就是同一个底座，key 报得对不对归 transport 自己。

#### Returns

`void`

#### Inherited from

[`ServerToolTransport`](ServerToolTransport.md).[`registerRoutes`](ServerToolTransport.md#registerroutes)

***

### requestRegistry()

> `protected` **requestRegistry**(`rpcReq`): `any`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1613

本次请求的**注册表视图**：把「前缀 claim 的 registry → transport 自己的 → dispatcher 的 →
系统保留」叠成一个 `get(toolId)` 视图，交给 dispatcher。

为什么要有它：`mount(RegB, '/v2')` 把注册表**按前缀**声明下来，但 dispatcher 只拿得到
一个全局 `registry`。不分层，多前缀就会共用最后一个注册表（`/api` 被 `/v2` 改掉）。
内置发现工具也从这里取清单（`ctx.registry`），所以它列的是**命中前缀**的工具，不是全局的。

系统保留层（`rpcTask` / `rpcApis`）排在最后：业务注册表里注册同名 id 就覆盖内置，
这是有意的扩展点。

#### Parameters

##### rpcReq

[`ToolRpcRequest`](../interfaces/ToolRpcRequest.md)

#### Returns

`any`

#### Inherited from

[`ServerToolTransport`](ServerToolTransport.md).[`requestRegistry`](ServerToolTransport.md#requestregistry)

***

### resolveRequestIdentity()

> `protected` **resolveRequestIdentity**(`rpcReq`, `rawReq?`, `rawRes?`): `Promise`\<`void`\>

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1585

框架侧的身份判定入点：取凭证 → `match` → 必要时 `assign` → 写 `request.identity`。
内置发现端点（`rpcApis`）也是普通工具，所以它与业务调用走的是同一次判定，没有第二条路。

没装策略就是 no-op（基类不启用任何身份逻辑）。每请求现算，不缓存策略的返回值；
三个钩子一律 await（`match`/`assign`/`revoke` 同步异步都可）。策略抛出的错误
（如 401）由 `processIncomingCall` 的顶级防护映射成响应，不在这里吞。

分工边界（设计文档 §10）：框架侧只备料与调接口；状态、TTL、计数器、凭证的 wire
位置与交付通道全在策略内。

#### Parameters

##### rpcReq

[`ToolRpcRequest`](../interfaces/ToolRpcRequest.md)

##### rawReq?

`any`

##### rawRes?

`any`

#### Returns

`Promise`\<`void`\>

#### Inherited from

[`ServerToolTransport`](ServerToolTransport.md).[`resolveRequestIdentity`](ServerToolTransport.md#resolverequestidentity)

***

### resolveRouteTool()

> `protected` **resolveRouteTool**(`rpcReq`): `any`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1601

取本次请求会解析到的工具实例，给策略当**只读备料**（策略可读注册时带的自定义字段）。
解析顺序与实际分发完全同一套（见 `requestRegistry`），所以策略看到的 `tool` 就是
待会儿真会被调的那个。解析不到就是 undefined，不抛错——工具不存在由 dispatcher 报 404，
不在身份这一步抢它的活。

#### Parameters

##### rpcReq

[`ToolRpcRequest`](../interfaces/ToolRpcRequest.md)

#### Returns

`any`

#### Inherited from

[`ServerToolTransport`](ServerToolTransport.md).[`resolveRouteTool`](ServerToolTransport.md#resolveroutetool)

***

### routeApiUrl()

> `protected` **routeApiUrl**(`prefix`): `string` \| `undefined`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1718

该前缀声明时使用的 apiUrl（用于重建 ToolRpcRequest.apiUrl）。

#### Parameters

##### prefix

`string`

#### Returns

`string` \| `undefined`

#### Inherited from

[`ServerToolTransport`](ServerToolTransport.md).[`routeApiUrl`](ServerToolTransport.md#routeapiurl)

***

### routeDiscoveryHandler()

> `protected` **routeDiscoveryHandler**(`prefix`): (() => `any`) \| `undefined`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1716

请求期解析：该前缀的发现处理器。

#### Parameters

##### prefix

`string`

#### Returns

(() => `any`) \| `undefined`

#### Inherited from

[`ServerToolTransport`](ServerToolTransport.md).[`routeDiscoveryHandler`](ServerToolTransport.md#routediscoveryhandler)

***

### routeRegistry()

> `protected` **routeRegistry**(`prefix`): `any`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1714

请求期解析：该前缀由哪个注册表服务。

#### Parameters

##### prefix

`string`

#### Returns

`any`

#### Inherited from

[`ServerToolTransport`](ServerToolTransport.md).[`routeRegistry`](ServerToolTransport.md#routeregistry)

***

### sendPipelineError()

> `protected` **sendPipelineError**(`err`, `rawRes`, `rpcReq?`): `Promise`\<`void`\>

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1594

顶级防护的出口：把流水线（身份判定、`validateRpcRequest`、dispatcher、业务工具）抛出的错误
映射成 RPC 错误封包并写回。取码规则统一（`err.code` 数字优先，其次 `err.status` 数字，否则 500），
所以内置发现端点被策略拒绝时，客户端拿到的错误形状与业务调用被拒绝时相同。

两件事与正常响应路径对齐（issue #10）：回显 `req-id`，并把这条请求交给
`manager.onRequestRejected`（审计钩子，默认 no-op）。

#### Parameters

##### err

`any`

##### rawRes

`any`

##### rpcReq?

[`ToolRpcRequest`](../interfaces/ToolRpcRequest.md)

#### Returns

`Promise`\<`void`\>

#### Inherited from

[`ServerToolTransport`](ServerToolTransport.md).[`sendPipelineError`](ServerToolTransport.md#sendpipelineerror)

***

### sendRpcResponse()

> `protected` **sendRpcResponse**(`rpcRes`, `rawRes`): `Promise`\<`void`\>

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/transports.d.ts:106

#### Parameters

##### rpcRes

[`ToolRpcResponse`](../interfaces/ToolRpcResponse.md)

##### rawRes

`ServerResponse`

#### Returns

`Promise`\<`void`\>

#### Overrides

[`ServerToolTransport`](ServerToolTransport.md).[`sendRpcResponse`](ServerToolTransport.md#sendrpcresponse)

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

[`ServerToolTransport`](ServerToolTransport.md).[`setApiUrl`](ServerToolTransport.md#setapiurl)

***

### start()

> **start**(`options?`): `Promise`\<`any`\>

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1554

启动物理监听

#### Parameters

##### options?

`any`

#### Returns

`Promise`\<`any`\>

#### Inherited from

[`ServerToolTransport`](ServerToolTransport.md).[`start`](ServerToolTransport.md#start)

***

### stop()

> **stop**(`force?`): `Promise`\<`void`\>

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/transports.d.ts:93

停止物理监听

#### Parameters

##### force?

`boolean`

#### Returns

`Promise`\<`void`\>

#### Overrides

[`ServerToolTransport`](ServerToolTransport.md).[`stop`](ServerToolTransport.md#stop)

***

### toMatchPrefix()

> `protected` **toMatchPrefix**(`prefix`): `string`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1694

前缀匹配用的 key：补尾斜杠，避免 '/api' 误匹配 '/apix'。
仅用于匹配与物理路由表，逻辑路由（getRoutes / 归属登记）用归一化前缀。

#### Parameters

##### prefix

`string`

#### Returns

`string`

#### Inherited from

[`ServerToolTransport`](ServerToolTransport.md).[`toMatchPrefix`](ServerToolTransport.md#tomatchprefix)

***

### toPathname()

> `protected` **toPathname**(`apiUrl`): `string`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1689

apiUrl（完整 URL，任何 scheme）或路径前缀 -> 归一化前缀（根为 '/'）。
规则由 route-path.ts 的 normalizeRoutePath 提供，与请求侧完全同一套：
折叠 `//`、解析 dot 段、按段解码、`%2F` 不当分隔符、尾斜杠默认等价。
空路径归一为 '/'，因为多数路由表拒绝空 path。

#### Parameters

##### apiUrl

`string`

#### Returns

`string`

#### Inherited from

[`ServerToolTransport`](ServerToolTransport.md).[`toPathname`](ServerToolTransport.md#topathname)

***

### toRpcRequest()

> `protected` **toRpcRequest**(`rawReq`, `rawRes?`): `Promise`\<[`ToolRpcRequest`](../interfaces/ToolRpcRequest.md)\>

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/transports.d.ts:105

#### Parameters

##### rawReq

`IncomingMessage`

##### rawRes?

`ServerResponse`\<`IncomingMessage`\>

#### Returns

`Promise`\<[`ToolRpcRequest`](../interfaces/ToolRpcRequest.md)\>

#### Overrides

[`ServerToolTransport`](ServerToolTransport.md).[`toRpcRequest`](ServerToolTransport.md#torpcrequest)

***

### unregisterRoutes()

> `protected` **unregisterRoutes**(): `void`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1568

注销本实例在 Manager 路由归属表上占的路由（stop 时必调）。
不调就会把路由永久锁在归属表上：stop 后同一前缀再上服务必报 Routing Conflict。

#### Returns

`void`

#### Inherited from

[`ServerToolTransport`](ServerToolTransport.md).[`unregisterRoutes`](ServerToolTransport.md#unregisterroutes)

***

### warnDiscoveryDeprecated()

> `protected` **warnDiscoveryDeprecated**(): `void`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1743

#### Returns

`void`

#### Inherited from

[`ServerToolTransport`](ServerToolTransport.md).[`warnDiscoveryDeprecated`](ServerToolTransport.md#warndiscoverydeprecated)
