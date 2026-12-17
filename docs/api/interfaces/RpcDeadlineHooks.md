[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / RpcDeadlineHooks

# Interface: RpcDeadlineHooks

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1750

## Properties

### onHardDeadline?

> `optional` **onHardDeadline?**: (`reason`) => `void`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1754

当 Hard Deadline (408) 触及时触发

#### Parameters

##### reason

[`RpcError`](../classes/RpcError.md)

#### Returns

`void`

***

### onResponseTimeout?

> `optional` **onResponseTimeout?**: () => `void`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:1752

当 Soft Deadline (102) 触及时触发

#### Returns

`void`
