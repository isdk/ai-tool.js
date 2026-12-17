[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / RouteEntry

# Interface: RouteEntry

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1472

路由表里的一条：**前缀内的一个路径（+ 命中条件）→ 一个工具寻址结果**。

它是「路由层」的映射，与「注册表层」（toolId → 工具实例）分开：
- 路由表回答「这个请求算调哪个工具」
- 注册表回答「那个工具是什么」

内置发现端点就是表里的一行（前缀根 + GET → `rpcApis`），所以它和业务 API 走同一条
流水线（`validateRpcRequest` / 身份判定 / `globalTimeout` / Tracker），没有旁路分支。

## Properties

### act?

> `optional` **act?**: `string`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1491

命中后要赋的 act；不写就沿用请求里的。

***

### path

> **path**: `string`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1477

**前缀内**路径，归一化后（`normalizeRoutePath`）。前缀根本身是 `'/'`；
`''` 与 `'/'` 同义（`normalizeRoutePath` 把空串当根），`/x` 与 `/x/` 默认同义。

***

### resId?

> `optional` **resId?**: `string`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1493

命中后要赋的 resId；不写就沿用请求里的。

***

### toolId

> **toolId**: `string`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1489

命中后解析到的工具 id（在注册表里查，查不到由 dispatcher 报 404）。

***

### when?

> `optional` **when?**: `object`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1479

命中条件。都不写就是「该路径上任何请求都算」。

#### act?

> `optional` **act?**: `string`

请求已带上的 act。

#### method?

> `optional` **method?**: `string`

HTTP method。声明侧大小写不敏感（`addRoute` 存进表时归成大写），
表里与匹配用的始终是大写值。Mailbox 没有 method，这一项自然不命中。
