[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / RPC\_DEFAULTS

# Variable: RPC\_DEFAULTS

> `const` **RPC\_DEFAULTS**: `object`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:479

RPC 协议默认配置值

## Type Declaration

### GLOBAL\_TIMEOUT\_MS

> **GLOBAL\_TIMEOUT\_MS**: `number`

默认全局硬超时时间 (ms)。dispatcher 的 `globalTimeout` 设为 `0` 即不设全局兵底

### ONCE\_FALLBACK\_MS

> **ONCE\_FALLBACK\_MS**: `number`

'once' 模式下的物理清理兜底时间 (ms)，默认 1小时

### RETRY\_AFTER\_MS

> **RETRY\_AFTER\_MS**: `number`

默认后台任务轮询间隔 (ms)

### TERMINATION\_GRACE\_MS

> **TERMINATION\_GRACE\_MS**: `number`

默认硬超时后的清理宽限期 (ms)
