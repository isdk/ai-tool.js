[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / RpcTaskRetentionConfig

# Interface: RpcTaskRetentionConfig

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:503

细粒度的保留策略配置

## Properties

### maxRetentionMs?

> `optional` **maxRetentionMs?**: `number`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:509

结果保留的硬性上限时间 (ms)，无论何种模式超过此时间必删

***

### mode

> **mode**: `number` \| `"once"` \| [`Once`](../enumerations/RpcTaskRetentionMode.md#once)

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:505

保留模式或毫秒数

***

### onceFallbackMs?

> `optional` **onceFallbackMs?**: `number`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:507

'once' 模式下的物理清理兜底时间 (ms)
