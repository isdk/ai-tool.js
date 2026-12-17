[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / RpcSessionIdentityOptions

# Interface: RpcSessionIdentityOptions

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:941

默认实现 A：服务端自签发会话凭证（有状态）。

**解决什么**：连上之后不可冒充——身份由服务端在首次连接签发，客户端不能自报，
别人拿不到你的会话；断线可续。
**不解决什么**：认证。任何人都能连上，连上就得到一个身份。

设计文档：根目录 `IDENTITY_POLICY_DESIGN.cn.md` §4。

## Properties

### deliver?

> `optional` **deliver?**: `string`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:971

下发通道（issue #6）。默认不下发：`assign` 只把凭证放进返回值，上不上 wire 看部署。

目前只有一种形状：`'header:<name>'`——策略自己经 `ctx.res.setHeader` 把凭证写进响应头。
它是**策略**写的，不是框架：契约 11 不变（框架不定义凭证的 header 名、不写响应）。
写不了就降级为不下发（没有 `ctx.res`、已 `headersSent`、非 HTTP 形状如 Mailbox）。

它只补上四步闭环里的第二步。取回那一步仍要自己配 `credentialReader`：
内置 reader 只读 `authorization`，客户端从响应头拿到的凭证它读不到。
所以 HTTP 上跑通一个会话闭环是两行：`deliver: 'header:x'` + `credentialReader: r => r.headers['x']`。

***

### maxEntries?

> `optional` **maxEntries?**: `number`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:952

登记表容量上限，默认 10000。超了先清过期项，仍超则不再发新凭证。

***

### maxUses?

> `optional` **maxUses?**: `number`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:950

单张凭证可被**出示**的次数上限：它是重放窗口限制（凭证被偷后最多还能用几次），不是会话长度。
计数单位 = `match` 被调用且带了凭证的次数；签发不计，重新签发只滑 TTL、不重置计数。
**默认不限**：HTTP 侧 `match` 是每请求一次，默认值一旦是个小数字（如 5），第 6 个请求就鉴权失败。
每连接只判定一次的通道（SSE：一次连接 = 一条长流）才适合把它设成 5 这类小值。

***

### registry?

> `optional` **registry?**: [`RpcCredentialRegistry`](RpcCredentialRegistry.md)

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:959

登记表有两个扩展起点：
① 继承 `RpcInProcessCredentialRegistry` 覆写 `entries`（换条目结构）；
② 拿它当参考、自己实现 `RpcCredentialRegistry` 四个方法，从这一个口子注入（持久化、跨进程共享、
外接 Redis / 数据库、LRU 等淘汰策略）。

***

### ttlMs?

> `optional` **ttlMs?**: `number`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:943

凭证有效期，默认 30s；每次被出示即向后滑动（活跃的不失效，闲置的失效）。
