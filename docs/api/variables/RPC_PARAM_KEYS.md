[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / RPC\_PARAM\_KEYS

# Variable: RPC\_PARAM\_KEYS

> `const` **RPC\_PARAM\_KEYS**: `object`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:27

框架会读写到 `params` 上的保留参数名（issue #15）。业务工具的参数名不要撞它们：
`aborter` 上放真值会被 tool-func 的 cancelable ability 当场拒（`makeClientToolRpcCancelable`
会先一步报出「这是保留名」）。

## Type Declaration

### ABORTER

> `readonly` **ABORTER**: `"aborter"`

tool-func 挂在 params 上的本地取消句柄；RPC 不让它上 wire

### REQ

> `readonly` **REQ**: `"_req"`

legacy compat（`enableLegacyCompat`）：服务端把底座原生请求/响应/信号灌进 params

### RES

> `readonly` **RES**: `"_res"`

### SIGNAL

> `readonly` **SIGNAL**: `"_signal"`
