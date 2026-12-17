[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / socketAddressFromBind

# Function: socketAddressFromBind()

> **socketAddressFromBind**(`args`): `string` \| `undefined`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:858

监听**前**的底座地址：apiUrl + 本轮 bind 参数 → 同一个地址 URI。

bind 参数本身的解析（`normalizeListenBind`）就在本文件：`BindOptions` 与底座地址是
同一件事的两半。本函数只做两件事：叠上 HTTP 的 host 语义，以及把 apiUrl 与 bind 合起来。

优先级：socket 声明 > apiUrl 的 authority（被 bind 改写）> 由 bind 参数造 > 没有。
返回 `undefined` 表示「没有底座可说」，由调用方兜底（HTTP 退回 apiUrl 的规范化值，
Fastify 用合成的实例占位 key）。

`bindDefaults` 只在 apiUrl 是裸 path 前缀时参与：那时 bind 参数是关于底座的唯一
声明，不补就会让「同一端口的两个 transport」各建一个 server（第二个必 EADDRINUSE）。
不传则表示「没声明就没底座」——尚未监听的共享实例不该假装自己占着某个端口。

## Parameters

### args

#### apiUrl?

`string`

#### bind?

[`BindOptions`](../interfaces/BindOptions.md)

#### bindDefaults?

[`BindOptions`](../interfaces/BindOptions.md)

## Returns

`string` \| `undefined`
