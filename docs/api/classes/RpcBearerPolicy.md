[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / RpcBearerPolicy

# Class: RpcBearerPolicy\<Req\>

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1119

Bearer 凭证策略：`authorization` header（RFC 7235）→ 身份。

服务端不签发凭证，所以没有下发需求，也没有登记表；状态在签发方那里。
可继承，覆写点一律 `protected`（设计文档 §7）。`name` 必须声明成 `string`（TS2416）。

## Type Parameters

### Req

`Req` = `any`

## Implements

- [`RpcIdentityPolicy`](../interfaces/RpcIdentityPolicy.md)\<`Req`\>

## Constructors

### Constructor

> **new RpcBearerPolicy**\<`Req`\>(`options`): `RpcBearerPolicy`\<`Req`\>

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1123

#### Parameters

##### options

[`RpcVerifiedCredentialOptions`](../interfaces/RpcVerifiedCredentialOptions.md)

#### Returns

`RpcBearerPolicy`\<`Req`\>

## Properties

### name

> `readonly` **name**: `string`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1121

与 'session' 对称：只写机制名（bearer 是 RFC 7235 的方案名）。必须声明成 string，见上。

#### Implementation of

[`RpcIdentityPolicy`](../interfaces/RpcIdentityPolicy.md).[`name`](../interfaces/RpcIdentityPolicy.md#name)

***

### options

> `protected` **options**: [`RpcVerifiedCredentialOptions`](../interfaces/RpcVerifiedCredentialOptions.md)

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1122

## Methods

### allowAnonymous()

> `protected` **allowAnonymous**(`ctx`): `boolean`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1154

这条请求允不允许匿名。选项是布尔就全局一刀切，是谓词就逐请求/逐 API 判定
（谓词拿到的就是 `match` 收到的那个 ctx，所以 `toolId` / `tool` / `prefix` 都在手上）。

#### Parameters

##### ctx

[`RpcIdentityContext`](../interfaces/RpcIdentityContext.md)\<`Req`\>

#### Returns

`boolean`

***

### assign()

> **assign**(`ctx`): [`RpcIdentity`](../interfaces/RpcIdentity.md)

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1135

生：没有效凭证时给这条连接的身份。返回体**不带** credential——服务端不签发凭证。

#### Parameters

##### ctx

[`RpcIdentityContext`](../interfaces/RpcIdentityContext.md)\<`Req`\>

#### Returns

[`RpcIdentity`](../interfaces/RpcIdentity.md)

#### Implementation of

[`RpcIdentityPolicy`](../interfaces/RpcIdentityPolicy.md).[`assign`](../interfaces/RpcIdentityPolicy.md#assign)

***

### assignIdentity()

> `protected` **assignIdentity**(`ctx`): [`RpcIdentity`](../interfaces/RpcIdentity.md)

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1164

`assign` 钩子的默认实现：匿名身份 = 连接级 uuid。

#### Parameters

##### ctx

[`RpcIdentityContext`](../interfaces/RpcIdentityContext.md)\<`Req`\>

#### Returns

[`RpcIdentity`](../interfaces/RpcIdentity.md)

***

### match()

> **match**(`ctx`): `Promise`\<[`RpcIdentity`](../interfaces/RpcIdentity.md) \| `undefined`\>

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1131

认：出示的凭证 → 哪个身份。签名带 Promise：`verify` 可以 async（验签要拉 JWKS、查库），
框架侧统一 await。

`allowAnonymous: false` 时，无凭证或验不过都走 `reject`（默认抛 401）——
返回 undefined 是「另起新会话」，不是拒绝，两者不能混。

#### Parameters

##### ctx

[`RpcIdentityContext`](../interfaces/RpcIdentityContext.md)\<`Req`\>

#### Returns

`Promise`\<[`RpcIdentity`](../interfaces/RpcIdentity.md) \| `undefined`\>

#### Implementation of

[`RpcIdentityPolicy`](../interfaces/RpcIdentityPolicy.md).[`match`](../interfaces/RpcIdentityPolicy.md#match)

***

### readCredential()

> `protected` **readCredential**(`ctx`): `string` \| `undefined`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1149

凭证从哪里取（issue #3）。

三种情况必须分得开，而 `ctx.credential === undefined` 本身分不开：
1. transport 的 reader 取到了 → 就用它（它懂这个协议）。
2. transport 已读过但没取到（`credentialRead`）→ reader 权威：默认不再自己读，
   只有显式 `fallback: 'authorization'` 才按标准 header 再读一次。
3. 没人读过（策略单独用 / 测试里直接 `match`）→ 默认读标准 `authorization`。

三条里策略能 consult 的来路只有两个：构造方递进来的 `ctx.credential`，和写死的
`readBearerCredential`。**没有可注入的 reader**——任意来路只能长在构造 ctx 的那一层
（transport 的 `credentialReader`，或裸用策略时调用方自己备 `ctx.credential`）。

#### Parameters

##### ctx

[`RpcIdentityContext`](../interfaces/RpcIdentityContext.md)\<`Req`\>

#### Returns

`string` \| `undefined`

***

### reject()

> `protected` **reject**(`credential`, `ctx`): `never`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1162

不认的时候怎么办：默认抛 `RpcStatusCode.UNAUTHENTICATED`（契约 1：拒绝必须抛，
不能用 undefined 表示）。状态串固定 `unauthenticated`，与 `dispatcher.handleError`
对 401 的自动补全一致，客户端拿到的 `err.code === 401` / `err.status === 'unauthenticated'`。

#### Parameters

##### credential

`string` \| `undefined`

##### ctx

[`RpcIdentityContext`](../interfaces/RpcIdentityContext.md)\<`Req`\>

#### Returns

`never`

***

### verify()

> `protected` **verify**(`credential`, `ctx`): [`RpcIdentity`](../interfaces/RpcIdentity.md) \| `Promise`\<[`RpcIdentity`](../interfaces/RpcIdentity.md) \| `undefined`\> \| `undefined`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1156

凭证怎么验：选项里的 `verify`。换验法（HMAC / JWKS / 查库）覆写这里。

#### Parameters

##### credential

`string`

##### ctx

[`RpcIdentityContext`](../interfaces/RpcIdentityContext.md)\<`Req`\>

#### Returns

[`RpcIdentity`](../interfaces/RpcIdentity.md) \| `Promise`\<[`RpcIdentity`](../interfaces/RpcIdentity.md) \| `undefined`\> \| `undefined`
