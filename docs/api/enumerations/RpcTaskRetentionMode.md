[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / RpcTaskRetentionMode

# Enumeration: RpcTaskRetentionMode

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:492

任务完成后结果保留模式

## Enumeration Members

### None

> **None**: `0`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:494

任务完成后立即销毁

***

### Once

> **Once**: `"once"`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:498

保留至第一次成功读取 (GET)

***

### Permanent

> **Permanent**: `-1`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:496

永久保留 (直至进程结束或手动删除)
