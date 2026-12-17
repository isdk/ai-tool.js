[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / makeClientToolRpcCancelable

# Function: makeClientToolRpcCancelable()

> **makeClientToolRpcCancelable**\<`T`\>(`Tool`, `options?`): [`WithCancelableRpc`](../type-aliases/WithCancelableRpc.md)\<`T`\>

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/browser.d.ts:207

让一个 `ClientTools` 类的远程调用变成**可取消的异步任务**：
`run()` / `fetch()` 返回挂了 `task` 的 `TaskPromise`，`p.task.abort(reason)` 与本地调用同形。

它做两件 tool-func 那个注入器**不做**的事：

1. **注入能力**（`makeToolFuncCancelable`），并且默认 `MultiTask`。
   单任务模式对 RPC 客户端不可用：同一个 stub 上第二次并发 `run()` 会直接抛
   `The task is running`（见 tool-func `createAborter`）。
2. **把 `func` / `fetch` 包进任务里**，并把内部 aborter 的 signal 灌给传输层。
   tool-func 的注入器只往类上塞方法，`func` 由工具作者自己写；而 `ClientTools.func`
   是框架写死的（转发到 `fetch`），发现出来的 stub 走的正是它——用户没有 `func` 可写。

第 2 件事才是关键：tool-func 的信号联动方向是**外部 → 内部**（`ctx.signal` 链进 aborter），
它不会把 aborter 的 signal 写回 `ctx.signal`。不接这一根线，`p.task.abort()` 只断本地
promise，服务端照跑——就是 issue #11 那个「静默失效」换个人口。接上之后，取消走的是
传输层已有的那条路：连接态切连接、曾回 `102` 则发 `$cancel`（SPEC §5.2），
传输层以 `AbortError` 拒绝，外层 task 跟着拒绝。

不开这个能力，取消照样成立——调用方自己传 `fetchOptions.signal` 就行。
这里加的只是「不必自己攒 AbortController」，以及任务池 / 超时定时器 / 外部信号解链
这些由 tool-func 在任务收尾时统一清掉的东西。

注意：**不**把 `timeout` 交给 tool-func 的 aborter。RPC 的死线只有一套
（`rpc-timeout` header + 服务端 `RpcDeadlineGuard`，见 `tool-rpc-timeout-spec.cn.md`），
再叠一层「整个任务链」的定时器就是第二套死线，两边会打架。`task.abort()` 只表示取消。

## Type Parameters

### T

`T` *extends* *typeof* [`ClientTools`](../@isdk/namespaces/ClientTools/README.md)

## Parameters

### Tool

`T`

要开能力的 `ClientTools` 子类（每个类只包一次，重复调用是幂等的）。

### options?

[`ClientToolCancelableOptions`](../interfaces/ClientToolCancelableOptions.md)

见 `ClientToolCancelableOptions`。

## Returns

[`WithCancelableRpc`](../type-aliases/WithCancelableRpc.md)\<`T`\>

同一个类（类型上带上 `TaskPromise` 调用面）。

## Example

```ts
class MyApi extends ClientTools {}
makeClientToolRpcCancelable(MyApi);
await MyApi.loadFrom();

const p = MyApi.get('generate').run({ prompt });
setTimeout(() => p.task.abort('用户停止'), 5000); // 远程任务真的会停
```
