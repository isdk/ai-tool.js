[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / RoutePathOptions

# Interface: RoutePathOptions

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:907

## Properties

### mode?

> `optional` **mode?**: `"request"` \| `"filesystem"`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:912

`request`：HTTP 请求路径与路由声明，dot 段越出根报 400。
`filesystem`：unix socket 之类真实文件路径，按 POSIX 语义在根上夹住。

***

### strictTrailingSlash?

> `optional` **strictTrailingSlash?**: `boolean`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:914

`/foo` 与 `/foo/` 是否算两条路由。默认 false（等价）。
