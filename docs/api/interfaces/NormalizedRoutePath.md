[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / NormalizedRoutePath

# Interface: NormalizedRoutePath

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:916

## Properties

### path

> **path**: `string`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:918

归一化后的路径，编码态，以 `/` 开头；根为 `/`。

***

### segments

> **segments**: `string`[]

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:920

解码后的段（`%2F` 保持编码），给 handler 取 toolId / resId。

***

### trailingSlash

> **trailingSlash**: `boolean`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:922

原始路径是否带尾斜杠（`strictTrailingSlash` 下用来区分两条路由）。
