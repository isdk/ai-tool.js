[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / MailboxServerTransportOptions

# Interface: MailboxServerTransportOptions

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/transports.d.ts:163

## Extends

- [`ServerToolTransportOptions`](ServerToolTransportOptions.md)

## Indexable

> \[`key`: `string`\]: `any`

## Properties

### ~~address?~~

> `optional` **address?**: `string`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/transports.d.ts:166

#### Deprecated

use apiUrl instead

***

### apiUrl?

> `optional` **apiUrl?**: `string`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:194

#### Inherited from

[`ServerToolTransportOptions`](ServerToolTransportOptions.md).[`apiUrl`](ServerToolTransportOptions.md#apiurl)

***

### credentialReader?

> `optional` **credentialReader?**: [`RpcCredentialReader`](../type-aliases/RpcCredentialReader.md)\<`any`\>

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1395

凭证取法（从原生 req 取一个字符串）。缺省读标准字段 `authorization`（去 Bearer 前缀）；
私有 header 由部署写自己的 reader（契约 9）。

#### Inherited from

[`ServerToolTransportOptions`](ServerToolTransportOptions.md).[`credentialReader`](ServerToolTransportOptions.md#credentialreader)

***

### dispatcher?

> `optional` **dispatcher?**: [`RpcServerDispatcher`](../classes/RpcServerDispatcher.md)

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1382

#### Inherited from

[`ServerToolTransportOptions`](ServerToolTransportOptions.md).[`dispatcher`](ServerToolTransportOptions.md#dispatcher)

***

### identity?

> `optional` **identity?**: [`RpcIdentityPolicy`](RpcIdentityPolicy.md)\<`any`\>

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1390

身份策略：凭证 → 身份。**不传就是 no-op**，基类不启用任何身份逻辑，
行为与今天逐字节一致。两个默认实现见 `identity-session.ts` / `identity-bearer.ts`。

装了它，业务调用与框架内置端点（当前只有发现端点）都走同一条判定；
「哪个 API 必须认证」在策略里判（`allowAnonymous` 可以是谓词），不在 transport 上。

#### Inherited from

[`ServerToolTransportOptions`](ServerToolTransportOptions.md).[`identity`](ServerToolTransportOptions.md#identity)

***

### mailbox?

> `optional` **mailbox?**: `Mailbox`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/transports.d.ts:164

***

### manager?

> `optional` **manager?**: `RpcClientTransportManager`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:193

#### Inherited from

[`ServerToolTransportOptions`](ServerToolTransportOptions.md).[`manager`](ServerToolTransportOptions.md#manager)

***

### mode?

> `optional` **mode?**: `"push"` \| `"pull"`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/transports.d.ts:167

***

### pullInterval?

> `optional` **pullInterval?**: `number`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/transports.d.ts:168
