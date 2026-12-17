[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / MailboxClientTransportOptions

# Interface: MailboxClientTransportOptions

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/transports.d.ts:113

## Extends

- [`ClientToolTransportOptions`](ClientToolTransportOptions.md)

## Indexable

> \[`key`: `string`\]: `any`

## Properties

### apiUrl?

> `optional` **apiUrl?**: `string`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:194

#### Inherited from

[`ClientToolTransportOptions`](ClientToolTransportOptions.md).[`apiUrl`](ClientToolTransportOptions.md#apiurl)

***

### clientAddress?

> `optional` **clientAddress?**: `string`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/transports.d.ts:117

***

### mailbox?

> `optional` **mailbox?**: `Mailbox`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/transports.d.ts:114

***

### manager?

> `optional` **manager?**: `RpcClientTransportManager`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:193

#### Inherited from

[`ClientToolTransportOptions`](ClientToolTransportOptions.md).[`manager`](ClientToolTransportOptions.md#manager)

***

### ~~serverAddress?~~

> `optional` **serverAddress?**: `string`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/transports.d.ts:116

#### Deprecated

use apiUrl instead

***

### timeout?

> `optional` **timeout?**: `number` \| \{ `keepAliveOnTimeout?`: `boolean`; `streamIdleTimeout?`: `number`; `value`: `number`; \}

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/transports.d.ts:118
