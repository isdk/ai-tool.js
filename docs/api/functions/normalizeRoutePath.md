[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / normalizeRoutePath

# Function: normalizeRoutePath()

> **normalizeRoutePath**(`raw`, `options?`): [`NormalizedRoutePath`](../interfaces/NormalizedRoutePath.md)

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:930

归一化一个路径（或 URL 的 path 部分）。

传入绝对 URL 时只取其 path 部分（scheme/authority/query 不属于路由路径）。
非法转义（`%ZZ`）报 400，不落到 500。

## Parameters

### raw

`string`

### options?

[`RoutePathOptions`](../interfaces/RoutePathOptions.md)

## Returns

[`NormalizedRoutePath`](../interfaces/NormalizedRoutePath.md)
