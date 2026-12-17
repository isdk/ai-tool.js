[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / RpcVerifiedCredentialOptions

# Interface: RpcVerifiedCredentialOptions

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1076

默认实现 B：凭证由外部签发、服务端只验证（无状态）。

**解决什么**：认证——谁能连、连上之后他是谁，由 `verify` 决定。
**不解决什么**：没带凭证的连接是谁（`allowAnonymous: false` 只是拒绝，不给身份）。

设计文档：根目录 `IDENTITY_POLICY_DESIGN.cn.md` §5。

## Properties

### allowAnonymous?

> `optional` **allowAnonymous?**: `boolean` \| ((`ctx`) => `boolean`)

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1088

无凭证 / verify 返回 undefined 时的行为。默认 true（走 `assign`）；false 则抛 401。

**可以是谓词**，粒度到单个 API：`allowAnonymous: (ctx) => ctx.toolId !== 'admin'`。
判定材料都在 ctx 里：`toolId` / `act` / `resId`、`prefix` / `apiUrl`、`tool`（注册表里那个实例，
可读它注册时带的自定义字段）。内置发现端点也是一个普通 `toolId`（`'rpcApis'`），
要单独定它的认证就写 `ctx.toolId !== 'rpcApis'`。
注意这是**认证**（要不要凭证）；「谁能调哪个工具」的授权仍归 `validateRpcRequest` 与业务。

***

### assign?

> `optional` **assign?**: (`ctx`) => [`RpcIdentity`](RpcIdentity.md)

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1093

没有效凭证时给这条连接什么身份。默认 uuid。就是 `RpcIdentityPolicy.assign` 的实现——
无凭证连接的 `assign` 产物就是所谓匿名身份，不再单开一个名字。

#### Parameters

##### ctx

[`RpcIdentityContext`](RpcIdentityContext.md)

#### Returns

[`RpcIdentity`](RpcIdentity.md)

***

### fallback?

> `optional` **fallback?**: `"none"` \| `"authorization"`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1111

transport 的 reader 返回 `undefined` 后，策略要不要自己再读一次凭证（issue #3）。

- `'none'`（默认）：reader 权威。它说「这个请求没带我要的凭证」，这条请求就是未认证，
  策略不会回头去读客户端递上来的 `authorization`——那是部署明确选择不信的凭证来路
  （鉴权代理拓扑：只认代理注入的私有 header）。
- `'authorization'`：反过来，忽略代理那条路，只认客户端自带的标准 `authorization` header。

两种都是合法拓扑，所以这里是个开关而不是隐式行为。默认 `'none'`：`identity` 在 1.1.0 后
才引入、尚未发布，没有兼容包被。

注：它只管「transport 读过但没读到」这一种情况。没人读过（策略单独用 / 测试里直接
`match`）时默认读标准 `authorization`——那是写死的，不是可配置的来路。
策略侧的凭证来路知识是**封闭**的：只有标准 bearer，不可注入自定义 reader（契约 9）。
私有 header 归构造 ctx 的那一层：transport 配 `credentialReader`，裸用策略的调用方
自己备 `ctx.credential`。

***

### verify

> **verify**: (`credential`, `ctx`) => [`RpcIdentity`](RpcIdentity.md) \| `Promise`\<[`RpcIdentity`](RpcIdentity.md) \| `undefined`\> \| `undefined`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1078

凭证 → 身份。返回 undefined 表示不认。可以是 async。验不验、怎么验（签名 / HMAC / 查库）全在这里。

#### Parameters

##### credential

`string`

##### ctx

[`RpcIdentityContext`](RpcIdentityContext.md)

#### Returns

[`RpcIdentity`](RpcIdentity.md) \| `Promise`\<[`RpcIdentity`](RpcIdentity.md) \| `undefined`\> \| `undefined`
