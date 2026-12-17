[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / RpcIdentityContext

# Interface: RpcIdentityContext\<Req, Res\>

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:361

交给策略的判定材料：transport 从 req（必要时 res）备出来的输入。req/res 是逃生口，框架侧不解析它们。
它是**输入**，`RpcIdentity` 是**输出**：ctx → `match` | `assign` → RpcIdentity。
客户端自报的 clientId 不在这里，在 `headers[RPC_HEADERS.CLIENT_ID]`。

## Type Parameters

### Req

`Req` = `any`

### Res

`Res` = `any`

## Properties

### act?

> `optional` **act?**: `string`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:391

***

### apiUrl?

> `optional` **apiUrl?**: `string`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:385

***

### credential?

> `optional` **credential?**: `string`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:369

transport 用 credentialReader 取出来的凭证；没有就是新连接。

***

### credentialRead?

> `optional` **credentialRead?**: `boolean`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:380

transport 已经跑过凭证 reader 了（`credential` 就是它的返回值）。

它把两种情况分开，而 `credential === undefined` 本身分不开：
- 「reader 读了，这个请求没带我要的凭证」→ `credentialRead: true` + `credential: undefined`；
- 「没人读过（策略单独用 / 测试里直接 `match`）」→ 两个字段都没有。

前者里 reader 是权威：策略不该回头自己读 `authorization`，否则部署明确不信的
凭证仍会被用（issue #3）。要那种拓扑就显式写 `fallback: 'authorization'`。

***

### headers?

> `optional` **headers?**: `Record`\<`string`, `string` \| `number` \| `string`[] \| `undefined`\>

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:382

已归一化的 header 集合。

***

### prefix?

> `optional` **prefix?**: `string`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:384

命中的逻辑前缀与 apiUrl：同一 transport 服务多个前缀时，策略可按前缀分租户。

***

### req?

> `optional` **req?**: `Req`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:362

***

### res?

> `optional` **res?**: `Res`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:367

交付句柄：策略要自己把 credential 下发给客户端（写响应头、写事件帧）时用。
框架侧不看它、不写它、不假设它是 HTTP 响应对象。没有交付需求的策略可以无视。

***

### resId?

> `optional` **resId?**: `string`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:392

***

### tool?

> `optional` **tool?**: `any`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:404

注册表里解析到的工具实例（`ServerTools` 那种）。解析顺序与实际分发同一套：
前缀 claim 的 registry → transport 自己的 → dispatcher 的 → 系统保留；都取不到就 undefined。

它是**只读备料**：策略可以读注册时带的自定义字段（继承 `ServerTools` 加的字段、`isApi` / `stream` /
`timeout` / `description` 等）来做「这个 API 要不要认证」的判定。框架不读它的任何字段、不解释语义。

所以「逐工具控制认不认」要自己写谓词，字段本身不产生效果：
`RpcBearerPolicy({ allowAnonymous: (ctx) => (ctx.tool as any)?.allowAnonymous === true })`。
注意 `tool` 可能是 `undefined`（工具未寻到），谓词要按 `undefined` 明确表态。

***

### toolId?

> `optional` **toolId?**: `string`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:390

本次调用的寻址结果（transport 已解析）：工具 id / 动作 / 资源 id。
内置发现端点也是一个普通工具 id（`'rpcApis'`），所以这里不需要为它开例外。
