[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / parseBearerCredential

# Function: parseBearerCredential()

> **parseBearerCredential**(`value`): `string` \| `undefined`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1180

把 `Authorization` 的**整值**按 RFC 7235 解析成凭证（不含找 header 那一段）。

只有 scheme、没有 token（`Bearer` / `Bearer   `）算**无凭证**，不是字面量凭证 `Bearer`。
它既不是「带前缀的 token」也不是「不带前缀的 token」；当凭证用就把「有没有凭证」
变成客户端凭一个空 header 就能造出来的状态：`allowAnonymous` 谓词、审计里的
「这次是否尝试认证」、自定义策略里的 `if (ctx.credential)` 全都会被骗。
只拦「整值就是 scheme」这一种：`Bearer Bearer` 仍是字面量 token `Bearer`，两者必须分得开
（代价：不带前缀、字面量恰好是 `bearer` 的 token 无法与空 scheme 区分，这里选 scheme）。

对外导出是给**懂自己凭证来路**的 reader 复用这一段解析（`tool-event` 的
`sseCredentialReader` 就是：它自己找 header/query，解析交给这里），不是往策略里开注入口：
策略侧的来路仍是封闭的（契约 9）。

## Parameters

### value

`string` \| `undefined`

## Returns

`string` \| `undefined`
