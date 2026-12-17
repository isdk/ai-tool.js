[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / RpcInProcessCredentialRegistry

# Class: RpcInProcessCredentialRegistry

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:983

内置的最小登记表实现：一个 Map + 时间戳，存在本进程内存里。要别的介质就换 `registry`。

四条实现契约（设计文档 §4）：
- `ensureCredential` 对同一身份**幂等复用**（反复断线不累积凭证），并滑动 TTL。
- `lookupIdentity` 只数**出示**次数，签发不计；过期/超次数即作废、**删除该条目**、返回 undefined。
- 满容量时先调一次 `prune(now)`，仍满则返回 undefined（策略据此降级为「不发续用凭证」，连接照常服务）。
- 框架侧不驱动过期（无定时器）：清理只发生在 `lookupIdentity` 命中作废项与 `ensureCredential`
  满容量两处，`prune` 是给部署自己接定时任务的入口。

## Implements

- [`RpcCredentialRegistry`](../interfaces/RpcCredentialRegistry.md)

## Constructors

### Constructor

> **new RpcInProcessCredentialRegistry**(`options?`): `RpcInProcessCredentialRegistry`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1003

#### Parameters

##### options?

###### maxEntries?

`number`

###### maxUses?

`number`

###### ttlMs?

`number`

#### Returns

`RpcInProcessCredentialRegistry`

## Properties

### entries

> `protected` **entries**: `Map`\<`string`, \{ `expiresAt`: `number`; `identityId`: `string`; `uses`: `number`; \}\>

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:988

存储本体。protected 是为了子类换条目结构时不用换掉整个登记表。
key 是**凭证**——所以按身份找凭证要靠下面那个第二索引。

***

### identityIndex

> `protected` **identityIndex**: `Map`\<`string`, `string`\>

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:998

第二索引：`ensureCredential` 按**身份**找凭证，而 `entries` 按**凭证**为 key。
没有它就得线性扫（`@isdk/tool-event` 的原实现是两处线性扫，一万条时不能这么写）。
幂等复用契约保证一个身份至多一张活动凭证，所以这个索引是 1:1。

***

### maxEntries

> `protected` **maxEntries**: `number`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1002

***

### maxUses?

> `protected` `optional` **maxUses?**: `number`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1001

undefined = 不限出示次数（默认）。

***

### ttlMs

> `protected` **ttlMs**: `number`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:999

## Methods

### drop()

> `protected` **drop**(`credential`, `identityId`): `void`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1013

删条目与它的第二索引（索引只在自己那张凭证上才删，避免误删刚换上的新凭证）。

#### Parameters

##### credential

`string`

##### identityId

`string`

#### Returns

`void`

***

### ensureCredential()

> **ensureCredential**(`identityId`): `string` \| `undefined`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1008

取该身份的凭证：没有就发一张，有就复用并滑动有效期。容量满时返回 undefined。

#### Parameters

##### identityId

`string`

#### Returns

`string` \| `undefined`

#### Implementation of

[`RpcCredentialRegistry`](../interfaces/RpcCredentialRegistry.md).[`ensureCredential`](../interfaces/RpcCredentialRegistry.md#ensurecredential)

***

### lookupIdentity()

> **lookupIdentity**(`credential?`): `string` \| `undefined`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1009

出示凭证 → 它是哪个身份；过期/超次数则作废并返回 undefined。
**作废即删除该条目**（不是留在表里等 prune）：否则只增不减，容量全靠 maxEntries 兜底。

#### Parameters

##### credential?

`string`

#### Returns

`string` \| `undefined`

#### Implementation of

[`RpcCredentialRegistry`](../interfaces/RpcCredentialRegistry.md).[`lookupIdentity`](../interfaces/RpcCredentialRegistry.md#lookupidentity)

***

### prune()

> **prune**(`now?`): `number`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1011

清理过期项，返回清掉的数量。`ensureCredential` 满容量时内部调它一次；部署也可自己接定时任务调它。

#### Parameters

##### now?

`number`

#### Returns

`number`

#### Implementation of

[`RpcCredentialRegistry`](../interfaces/RpcCredentialRegistry.md).[`prune`](../interfaces/RpcCredentialRegistry.md#prune)

***

### revoke()

> **revoke**(`identityId`): `void`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1010

身份没了 → 丢弃它的全部凭证。

#### Parameters

##### identityId

`string`

#### Returns

`void`

#### Implementation of

[`RpcCredentialRegistry`](../interfaces/RpcCredentialRegistry.md).[`revoke`](../interfaces/RpcCredentialRegistry.md#revoke)
