[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / RPC\_APIS\_TOOL\_ID

# Variable: RPC\_APIS\_TOOL\_ID

> `const` **RPC\_APIS\_TOOL\_ID**: `"rpcApis"` = `"rpcApis"`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:475

内置发现端点的**保留工具 id**。

它就是一个注册在 `systemRegistry` 里的普通工具（实现见 `rpc-apis.ts`），所以列工具清单
这件事和业务调用走同一条流水线：`validateRpcRequest` 拦得到、身份策略判定得到、
`globalTimeout` 管得到、Tracker 记得到。客户端 `loadApis()` 默认就发这个 id。

常量放在这里（而不是 `rpc-apis.ts`）是因为客户端侧也要用它，而那边不能把服务端工具类
带进浏览器包。
