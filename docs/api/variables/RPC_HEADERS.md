[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / RPC\_HEADERS

# Variable: RPC\_HEADERS

> `const` **RPC\_HEADERS**: `object`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:441

标准 Header 定义。

## Type Declaration

### ACT

> **ACT**: `string`

(可选) 动作或子方法

### CLIENT\_ID

> **CLIENT\_ID**: `string`

客户端标识 (用于 session 识别)

### ~~FUNC~~

> **FUNC**: `string`

#### Deprecated

use TOOL_ID instead

### REQUEST\_ID

> **REQUEST\_ID**: `string`

请求唯一 ID (由客户端生成或传输层补齐，且必须在响应中回显)

### RES\_ID

> **RES\_ID**: `string`

(可选) 资源唯一标识 (Resource ID)

### RETRY\_AFTER

> **RETRY\_AFTER**: `string`

任务退避/轮询间隔参考 (ms)

### TIMEOUT

> **TIMEOUT**: `string`

业务执行超时声明 (ms)。
`0` 是显式值，意思是「不要死线」（与「不发这个头」不同：不发 = 让服务端自己按
工具元数据 / `globalTimeout` 定）。

### TOOL\_ID

> **TOOL\_ID**: `string`

工具/函数标识

### TRACE\_ID

> **TRACE\_ID**: `string`

链路追踪 ID
