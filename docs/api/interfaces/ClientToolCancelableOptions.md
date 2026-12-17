[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / ClientToolCancelableOptions

# Interface: ClientToolCancelableOptions

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/browser.d.ts:146

`makeClientToolRpcCancelable` 的选项。

## Properties

### maxTaskConcurrency?

> `optional` **maxTaskConcurrency?**: `number`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/browser.d.ts:151

同一个工具实例上的最大并发任务数（tool-func 的信号量）。
不配 = 不限并发。需要「客户端限流」时用它，而不是自己排队。
