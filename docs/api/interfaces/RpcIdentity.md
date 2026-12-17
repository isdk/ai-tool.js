[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / RpcIdentity

# Interface: RpcIdentity

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:329

一次连接的身份判定结果。

## Properties

### attributes?

> `optional` **attributes?**: `Record`\<`string`, `any`\>

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:341

策略自定义的身份属性。键名与值形态都是策略与业务之间的私有约定：框架不校验、不命名空间化、
不限制值形态（结构化对象照用），只原样递到 `ctx.identity.attributes`。

***

### credential?

> `optional` **credential?**: `string`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:347

只出现在 `assign` 的返回值里：要交给客户端、供它断线后带回来的续用凭证。
`match` 的返回值里不出现。形态归策略实现（会话令牌 / api key / ticket）。
**下发通道也归策略**（HTTP 响应头 / query / SSE 的 welcome 帧）：框架侧不定义凭证的 header 名。

***

### id

> **id**: `string`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:336

服务端判定的会话/身份 id。**粒度由策略决定**：连接级（默认实现 A：uuid，一条连接一个）
或用户级（`p.sub`，同一用户跨连接同一个）。下游按 clientId 建会话表的 transport（tool-event 的
clients / resumable / sessions 三张表）要求它是连接级——用户级 id 会把同一用户的多个连接
合并成一个会话。要用户级身份又要有连接级会话，就把用户 id 放 `attributes`，`id` 用连接级 uuid。
