[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / manifestItems

# Function: manifestItems()

> **manifestItems**(`json`): `any`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1846

把注册表自己交的整张清单过一遍 `manifestItem`（issue #9）。

为什么需要它：清单合并时，会 `toJSON()` 的那一层是**返回值原样合并**的。只剥枚举路径的话，
一个自带 `toJSON()` 的注册表（或覆写了 `toJSON()` 的子类）仍然能把函数体发到发现端点——
于是「不导出 `func`」只是每个注册表的自觉，而不是框架的保证。Core 自己的
`ServerTools.toJSON()` 早就剥了，所以内置路径看上去是安全的，缺口容易看漏。

形态不变：只逐条目剥，不改键名、不改顺序、不增删条目。`manifestItem` 对已剥过的条目
是幂等的，所以内置清单过这一遍不会变样。清单可以是 Promise（异步 `toJSON()`），
那时返回 Promise，由合并层照原来的方式等。

## Parameters

### json

`any`

## Returns

`any`
