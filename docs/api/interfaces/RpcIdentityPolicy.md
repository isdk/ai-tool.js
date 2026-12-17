[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / RpcIdentityPolicy

# Interface: RpcIdentityPolicy\<Req\>

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:407

身份策略：凭证 → 身份。外部认证协议通过替换策略接入。

## Type Parameters

### Req

`Req` = `any`

## Properties

### assign

> **assign**: (`ctx`) => [`RpcIdentity`](RpcIdentity.md) \| `Promise`\<[`RpcIdentity`](RpcIdentity.md)\>

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:416

生：没有效凭证 → 为这条连接指派新身份。返回体可带 credential（要下发给客户端的续用凭证）。

#### Parameters

##### ctx

[`RpcIdentityContext`](RpcIdentityContext.md)\<`Req`\>

#### Returns

[`RpcIdentity`](RpcIdentity.md) \| `Promise`\<[`RpcIdentity`](RpcIdentity.md)\>

***

### match

> **match**: (`ctx`) => [`RpcIdentity`](RpcIdentity.md) \| `Promise`\<[`RpcIdentity`](RpcIdentity.md) \| `undefined`\> \| `undefined`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:414

认：出示的凭证 → 哪个身份。返回 undefined = 另起新会话，不是拒绝。
同步异步都可：验签要拉 JWKS、查库要 await，所以返回类型带 Promise，**框架侧一律 await**。

#### Parameters

##### ctx

[`RpcIdentityContext`](RpcIdentityContext.md)\<`Req`\>

#### Returns

[`RpcIdentity`](RpcIdentity.md) \| `Promise`\<[`RpcIdentity`](RpcIdentity.md) \| `undefined`\> \| `undefined`

***

### name

> `readonly` **name**: `string`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:409

诊断用名字，出现在日志与审计里。

***

### revoke?

> `optional` **revoke?**: (`identityId`) => `void` \| `Promise`\<`void`\>

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:418

销：会话彻底没了（流关死、通道 reset）→ 丢弃该身份的凭证。P0/P1 无调用点，给通道事件预留。

#### Parameters

##### identityId

`string`

#### Returns

`void` \| `Promise`\<`void`\>
