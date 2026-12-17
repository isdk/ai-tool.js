[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / RouteRemountMode

# Type Alias: RouteRemountMode

> **RouteRemountMode** = `"replace"` \| `"throw"`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1402

同一前缀的同类路由被重复声明时的处理方式。
- 'replace'（默认）：新的 registry / discoveryHandler 接管已声明的路由，不再重复注册物理路由。
- 'throw'：调用 onDuplicateRoute 抛出（框架自有的重复路由错误，或基类通用错误）。
