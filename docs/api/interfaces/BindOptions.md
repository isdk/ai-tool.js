[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / BindOptions

# Interface: BindOptions

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:816

`start()` / transport options 里的显式 bind 参数：调用方**声明**这一轮要怎么监听。
它是底座地址的输入侧，所以与 `socketAddressFromBind()` 同在一个文件。

## Properties

### host?

> `optional` **host?**: `string`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:817

***

### path?

> `optional` **path?**: `string`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:821

unix socket 路径（Fastify 用 path，Node 用 path/socketPath）；指定 port 时被忽略。

***

### port?

> `optional` **port?**: `string` \| `number`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:819

`0` 表示由内核挑端口，属于观测而非声明，不参与 key。

***

### socket?

> `optional` **socket?**: `string`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:823

***

### socketPath?

> `optional` **socketPath?**: `string`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:822
