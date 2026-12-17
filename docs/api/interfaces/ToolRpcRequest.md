[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / ToolRpcRequest

# Interface: ToolRpcRequest

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:532

传输层到调度层的归一化 RPC 请求封包

## Properties

### act?

> `optional` **act?**: `string`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:538

(可选) 动作

***

### apiUrl

> **apiUrl**: `string`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:534

完整的寻址路径

***

### clientId?

> `optional` **clientId?**: `string`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:544

客户端标识 (可选，用于 session 识别)

***

### headers

> **headers**: `Record`\<`string`, `string` \| `number` \| `string`[] \| `undefined`\>

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:556

全量归一化 Header

***

### identity?

> `optional` **identity?**: [`RpcIdentity`](RpcIdentity.md)

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:550

服务端判定的身份（装了 `RpcIdentityPolicy` 才有）。未装策略时是 undefined，
`clientId` 就是客户端自报值（透传）。装策略时基类保证 `clientId === identity.id`。
身份本体只走这一处，业务侧从 `ctx.identity` 读（设计文档 §9）。

***

### params

> **params**: `any`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:554

已解构的业务参数负载

***

### raw?

> `optional` **raw?**: `any`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:558

逃生口

***

### requestId

> **requestId**: `string`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:552

本次请求唯一标识

***

### resId?

> `optional` **resId?**: `string`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:540

(可选) 资源 ID

***

### toolId

> **toolId**: `string`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:536

工具/函数标识名

***

### traceId?

> `optional` **traceId?**: `string`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:542

追踪 ID
