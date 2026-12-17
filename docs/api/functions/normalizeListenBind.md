[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / normalizeListenBind

# Function: normalizeListenBind()

> **normalizeListenBind**(`options?`): [`ResolvedListenBind`](../interfaces/ResolvedListenBind.md)

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:843

解析 bind 参数：socket 的三个别名（`path` / `socketPath` / `socket`）、
**socket 优先于 host/port**、port 转成数（环境变量那种字符串也要能进来）。

别名与优先级只写这一处：`socketAddressFromBind()` 造声明地址时用它，transport 的
`_start()` 拿监听参数时也用它。两边不同一份，声明地址与真实监听就会错开（以前确实
各写一遍，所以漂移过）。

socket 优先与 Node「给了 port 就忽略 path」相反：底座必须是同一个东西。
**默认值不在这里定**：HTTP 未声明 host 时监听 `0.0.0.0`，Fastify 保持它自己的默认。

## Parameters

### options?

[`BindOptions`](../interfaces/BindOptions.md)

## Returns

[`ResolvedListenBind`](../interfaces/ResolvedListenBind.md)
