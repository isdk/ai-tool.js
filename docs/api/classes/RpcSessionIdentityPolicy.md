[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / RpcSessionIdentityPolicy

# Class: RpcSessionIdentityPolicy\<Req\>

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1029

会话身份策略：服务端在首次连接签发凭证，客户端断线后带回来续用。

完整闭环是四步：签发 → 下发 → 客户端带回来 → 认。本类默认只做第一与第四步，
中间两步要部署配（issue #6）：
1. 下发：`deliver: 'header:rpc-session'`（策略自己经 `ctx.res` 写响应头），或覆写 `deliverCredential()` 换通道。
2. 取回：`credentialReader: (r) => r.headers['rpc-session']`（内置 reader 只读 `authorization`，读不到响应头里那张）。

两步都不配时它仍然可用，只是每次连接都是新身份（不报错、不警告）——它是**防冒充**，
不是登录流程：不配闭环不会让任何请求失败，只是续用不了。

可继承，覆写点一律 `protected`（设计文档 §7）。`name` 必须声明成 `string`：
写成 `readonly name = 'session'` 会被推断成字面量类型，子类换不了 `name`（TS2416）。

## Type Parameters

### Req

`Req` = `any`

## Implements

- [`RpcIdentityPolicy`](../interfaces/RpcIdentityPolicy.md)\<`Req`\>

## Constructors

### Constructor

> **new RpcSessionIdentityPolicy**\<`Req`\>(`options?`): `RpcSessionIdentityPolicy`\<`Req`\>

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1038

#### Parameters

##### options?

[`RpcSessionIdentityOptions`](../interfaces/RpcSessionIdentityOptions.md)

#### Returns

`RpcSessionIdentityPolicy`\<`Req`\>

## Properties

### deliverHeader?

> `protected` `optional` **deliverHeader?**: `string`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1037

`deliver` 解析结果：要写哪个响应头。`undefined` = 不下发（默认）。

***

### maxEntries

> `protected` **maxEntries**: `number`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1035

***

### maxUses?

> `protected` `optional` **maxUses?**: `number`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1034

***

### name

> `readonly` **name**: `string`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1031

与 'bearer' 对称：只写机制名。必须声明成 string，见上。

#### Implementation of

[`RpcIdentityPolicy`](../interfaces/RpcIdentityPolicy.md).[`name`](../interfaces/RpcIdentityPolicy.md#name)

***

### registry

> `protected` **registry**: [`RpcCredentialRegistry`](../interfaces/RpcCredentialRegistry.md)

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1032

***

### ttlMs

> `protected` **ttlMs**: `number`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1033

## Methods

### assign()

> **assign**(`ctx`): [`RpcIdentity`](../interfaces/RpcIdentity.md)

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1047

生：为这条连接指派新身份。返回体带 credential（要下发给客户端的续用凭证）；
登记表满容量时 `ensureCredential` 返回 undefined，降级为「不发续用凭证」，连接照常服务。

#### Parameters

##### ctx

[`RpcIdentityContext`](../interfaces/RpcIdentityContext.md)\<`Req`\>

#### Returns

[`RpcIdentity`](../interfaces/RpcIdentity.md)

#### Implementation of

[`RpcIdentityPolicy`](../interfaces/RpcIdentityPolicy.md).[`assign`](../interfaces/RpcIdentityPolicy.md#assign)

***

### decorate()

> `protected` **decorate**(`identity`, `ctx`): [`RpcIdentity`](../interfaces/RpcIdentity.md)

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1065

身份出厂后的加工点：默认原样返回。加租户 / 加属性覆写这里，不要自己访问登记表。

#### Parameters

##### identity

[`RpcIdentity`](../interfaces/RpcIdentity.md)

##### ctx

[`RpcIdentityContext`](../interfaces/RpcIdentityContext.md)\<`Req`\>

#### Returns

[`RpcIdentity`](../interfaces/RpcIdentity.md)

***

### deliverCredential()

> `protected` **deliverCredential**(`credential`, `ctx`): `void`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1061

下发：把凭证交给客户端。默认只处理 `deliver: 'header:<name>'` 这一种 HTTP 形状，
且用的是 `ctx.res` 这个逃生口（框架侧不写响应、不定义 header 名，契约 11）。
拿不到可写的 res 就降级为不下发（Mailbox 的回复 header 在 `sendRpcResponse` 内部才成形）。
要别的通道（query / SSE welcome 帧）就覆写这里。

#### Parameters

##### credential

`string`

##### ctx

[`RpcIdentityContext`](../interfaces/RpcIdentityContext.md)\<`Req`\>

#### Returns

`void`

***

### match()

> **match**(`ctx`): [`RpcIdentity`](../interfaces/RpcIdentity.md) \| `undefined`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1042

认：出示的凭证 → 哪个身份。返回 undefined = 另起新会话（框架侧接着调 `assign`），不是拒绝。

#### Parameters

##### ctx

[`RpcIdentityContext`](../interfaces/RpcIdentityContext.md)\<`Req`\>

#### Returns

[`RpcIdentity`](../interfaces/RpcIdentity.md) \| `undefined`

#### Implementation of

[`RpcIdentityPolicy`](../interfaces/RpcIdentityPolicy.md).[`match`](../interfaces/RpcIdentityPolicy.md#match)

***

### newIdentityId()

> `protected` **newIdentityId**(`ctx`): `string`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1063

新身份的 id：默认连接级 uuid。要用户级 id 就覆写这里（代价见设计文档 §5 的注）。

#### Parameters

##### ctx

[`RpcIdentityContext`](../interfaces/RpcIdentityContext.md)\<`Req`\>

#### Returns

`string`

***

### parseDelivery()

> `protected` **parseDelivery**(`spec?`): `string` \| `undefined`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1054

`deliver` 选项的解析：只认 `'header:<name>'`。写了别的形状就**构造时报错**，
不默默降级——否则「配了下发」与「没配」在部署眼里长得一样，难查。

#### Parameters

##### spec?

`string`

#### Returns

`string` \| `undefined`

***

### revoke()

> **revoke**(`identityId`): `void`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1049

销：丢弃该身份的凭证。P0/P1 无调用点（「一个 HTTP 请求结束」不等于「会话结束」），给通道事件预留。

#### Parameters

##### identityId

`string`

#### Returns

`void`

#### Implementation of

[`RpcIdentityPolicy`](../interfaces/RpcIdentityPolicy.md).[`revoke`](../interfaces/RpcIdentityPolicy.md#revoke)
