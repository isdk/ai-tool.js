[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / RpcCredentialRegistry

# Interface: RpcCredentialRegistry

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:424

服务端签发凭证的登记表接口。框架侧只定义这四个方法与四条契约（设计文档 §4）：
存储介质、生命周期、是否共享、淘汰策略由实现决定。

## Methods

### ensureCredential()

> **ensureCredential**(`identityId`): `string` \| `undefined`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:426

取该身份的凭证：没有就发一张，有就复用并滑动有效期。容量满时返回 undefined。

#### Parameters

##### identityId

`string`

#### Returns

`string` \| `undefined`

***

### lookupIdentity()

> **lookupIdentity**(`credential?`): `string` \| `undefined`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:431

出示凭证 → 它是哪个身份；过期/超次数则作废并返回 undefined。
**作废即删除该条目**（不是留在表里等 prune）：否则只增不减，容量全靠 maxEntries 兜底。

#### Parameters

##### credential?

`string`

#### Returns

`string` \| `undefined`

***

### prune()

> **prune**(`now?`): `number`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:435

清理过期项，返回清掉的数量。`ensureCredential` 满容量时内部调它一次；部署也可自己接定时任务调它。

#### Parameters

##### now?

`number`

#### Returns

`number`

***

### revoke()

> **revoke**(`identityId`): `void`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:433

身份没了 → 丢弃它的全部凭证。

#### Parameters

##### identityId

`string`

#### Returns

`void`
