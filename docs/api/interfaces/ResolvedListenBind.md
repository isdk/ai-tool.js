[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / ResolvedListenBind

# Interface: ResolvedListenBind

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:826

`normalizeListenBind` 的产物：本轮实际怎么 listen；未声明的一律 undefined。

## Properties

### host?

> `optional` **host?**: `string`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:830

***

### port?

> `optional` **port?**: `number`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:829

***

### socket?

> `optional` **socket?**: `string`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:828

要 listen 的 socket 文件路径（已取齐写法，未做 URI 编码）。
