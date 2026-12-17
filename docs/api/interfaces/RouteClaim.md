[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / RouteClaim

# Interface: RouteClaim

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1448

一条已声明的逻辑路由（prefix 粒度，rpc / discovery 各自计数）。

**`prefix` 与 `apiUrl` 的分工：一个是路由身份，一个是原始声明。**

- `apiUrl`：调用方原样传进来的声明（`addRpcHandler` / `addDiscoveryHandler` /
  `mount` 的参数）。可以是任何 scheme 的完整 URL，也可以是裸 path 前缀，还可能
  带着 `//`、`.` / `..`、尾斜杠、percent-encoding。
- `prefix`：`toPathname(apiUrl)` 的产物，即 `normalizeRoutePath(apiUrl,
  { mode: 'request' })` 的 canonical path——绝对路径、无尾斜杠（根为 `/`）、
  段已解码、dot 段已解析。声明侧与请求侧走同一套规则，所以 claim 的 key 与请求
  命中的 key 必然一致。

谁用哪个：
- `prefix` 是 `routeClaims` 的 map key、`getRoutes()` 的内容、归属表的路由部分；
  物理分发表用 `toMatchPrefix(prefix)`（补尾斜杠，所以 `/api` 不会误配 `/apix`）。
- `apiUrl` 的**地址部分不参与任何 key**：底座归 `getListenAddr()` 管，所以
  `http://h:3000/api` 与 `/api` 得到同一个 prefix。保留原值是为了请求期重建
  `ToolRpcRequest.apiUrl`（Manager 的 SSRF 校验按它匹配）：Fastify 优先用命中
  claim 的 `apiUrl`，HTTP 用 transport 的 apiUrl + Host 头，Mailbox 固定用自己的。

`rpc` / `discovery` 各自计数：同一前缀上先声明发现路由再声明 RPC 不算重复；
同类第二次声明才走 `remount`（默认 replace：只换 registry / discoveryHandler 并告警，
不重复注册物理路由；`throw` 经 `onDuplicateRoute` 抛错）。`prefix` 一旦建立就不变。

## Properties

### apiUrl

> **apiUrl**: `string`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1452

声明该前缀时传入的原始 apiUrl（不参与 key；请求期用于重建 ToolRpcRequest.apiUrl）。

***

### discovery

> **discovery**: `boolean`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1460

是否已声明发现路由。

***

### discoveryHandler?

> `optional` **discoveryHandler?**: () => `any`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1456

该前缀的发现处理器。

#### Returns

`any`

***

### prefix

> **prefix**: `string`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1450

归一化前缀（canonical path），无尾斜杠；根为 '/'。路由身份，也是 map key。

***

### registry?

> `optional` **registry?**: `any`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1454

该前缀的工具注册表（为何按前缀绑定见 `RouteClaimOptions.registry`）。

***

### rpc

> **rpc**: `boolean`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1458

是否已声明 RPC 路由。
