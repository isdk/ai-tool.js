[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / readBearerCredential

# Function: readBearerCredential()

> **readBearerCredential**(`req`): `string` \| `undefined`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1193

内置凭证 reader：只读标准字段 `authorization`（去 `Bearer ` 前缀，RFC 7235）。

私有 header（鉴权代理、Electron payload、EventSource 的 query）由部署写自己的 reader，
框架侧不猜。transport 的默认 reader 用它：HTTP 与 Mailbox 的原生请求都带 `headers`，
所以同一个函数覆盖两者；拿不到 `headers` 时退到已归一化的 `ToolRpcRequest.headers`。

对外导出的判据是「下游在用」（`src/transports/README.cn.md` 的公开面判据）：
`tool-event` 的 SSE reader 走同一个解析，两个包对同一个请求就不会给出不同答案。
它仍是「内置 reader」而非可注入口——要换来路就在构造 ctx 的那一层换
（transport 配 `credentialReader`，裸用策略时调用方自己备 `ctx.credential`）。

## Parameters

### req

`any`

## Returns

`string` \| `undefined`
