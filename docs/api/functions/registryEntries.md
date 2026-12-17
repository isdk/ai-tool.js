[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / registryEntries

# Function: registryEntries()

> **registryEntries**(`registry`): `Generator`\<\[`string`, `any`\]\>

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1820

一个注册表**层**在没有 `toJSON()` 时能列出的 `[工具 id, 工具]` 对。

形态优先级：静态 `items`（ToolFunc 家族）→ `entries()`（Map 形状）→ 自有键（普通对象映射）。
认不出任何可枚举形态就是空生成器，不抛错——列不出清单是挂载姿势的问题，
由调用方决定回空清单还是报错。

为什么导出：服务端 transport 的**注册表视图**（`ServerToolTransport.requestRegistry`）
也要枚举同样的三种形态，两处必须同一套规则，否则「直接挂 dispatcher 的注册表」和
「经 transport 挂」会列出不同的工具。

## Parameters

### registry

`any`

## Returns

`Generator`\<\[`string`, `any`\]\>
