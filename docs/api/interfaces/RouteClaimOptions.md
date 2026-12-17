[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / RouteClaimOptions

# Interface: RouteClaimOptions

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1404

声明路由时可携带的逻辑信息。

## Properties

### discoveryHandler?

> `optional` **discoveryHandler?**: () => `any`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1419

该前缀的发现处理器（`mount` 里就是 `() => serverTools.toJSON()`）。同样按前缀绑定。

#### Returns

`any`

***

### registry?

> `optional` **registry?**: `any`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1417

该前缀的**工具注册表**（`ServerTools` 那种：`registry.get(toolId)`，没有 `get`
就退化成 `registry[toolId]`，取到的 tool 有 `run` / `params` / `stream`）。
类型是 `any` 因为框架不关心工具形态，只要求这两个取法。

它不是「路由注册表」（物理路由表在 transport 自己那里，如 HTTP 的
`binding.routes`），而且**按前缀绑定**而不是挂在 transport 上：一个 transport
可以服务多个前缀，各自的工具集不同；若共用 `this.registry`，第二次
`mount(RegB, '/v2')` 就会把 `/api` 也改指向 RegB。请求期由 `requestRegistry(rpcReq)`
按命中前缀分层解析（该前缀的 claim → transport 自己的 registry → dispatcher 的）；
`routeRegistry(prefix)` 只是那层解析里读 claim 的一环，不是适配器该调的入口。

***

### remount?

> `optional` **remount?**: [`RouteRemountMode`](../type-aliases/RouteRemountMode.md)

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1421

重复声明时的行为，默认 'replace'。
