[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / manifestItem

# Function: manifestItem()

> **manifestItem**(`tool`): `any`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1833

单个工具条目的形态归工具自己定（`toJSON()` 是它的约定），框架不裁剪字段——
**只有一个例外：函数体**（issue #2）。

`ToolFunc.toJSON()` 会把 `func` 序列成源码字符串（那是 `allowExportFunc` 的本地执行通道），
所以「照工具自己的 `toJSON()` 回」就等于把实现源码发到发现端点。`ServerTools.toJSON()` 早就
知道这一点（`if (!item.allowExportFunc) delete item.func`）；枚举路径以前不可达，所以从没暴露。
这里与它对齐：默认剥掉 `func`，`allowExportFunc: true` 才导出。

框架取用的每一条都过这里：枚举出的清单、`act: 'get'` 的单条，以及**注册表自带
`toJSON()` 返回来的每一条**（见 `manifestItems`，issue #9）。

## Parameters

### tool

`any`

## Returns

`any`
