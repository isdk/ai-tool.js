[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / ToolRpcResponse

# Interface: ToolRpcResponse

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:563

调度层向传输层的归一化结果对象

## Properties

### data?

> `optional` **data?**: `any`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:566

***

### error?

> `optional` **error?**: `object`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:568

#### code

> **code**: `number`

业务错误码 (对应 HTTP 错误码)

#### data?

> `optional` **data?**: `any`

#### message

> **message**: `string`

#### stack?

> `optional` **stack?**: `string`

#### status?

> `optional` **status?**: `string`

状态标识字符串 (可选，如 'not_found', 'missing_params')

***

### headers?

> `optional` **headers?**: `Record`\<`string`, `string` \| `number` \| `string`[] \| `undefined`\>

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:567

***

### raw?

> `optional` **raw?**: `any`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:577

***

### status

> **status**: `number`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:565

响应状态码 (物理协议映射值，如 200, 404, 500)
