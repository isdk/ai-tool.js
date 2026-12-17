[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / normalizeHostAndPort

# Function: normalizeHostAndPort()

> **normalizeHostAndPort**(`value`): `string`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:778

把 `host[:port]` 这种写法归一成可比较的形式：小写、去末尾点（`example.com.` ≡
`example.com`）、去默认端口（`:80` / `:443`）；IPv6 字面量只处理方括号外的部分。

输入是 HTTP `Host` 头那种值（`request.headers.host`）：**不含 userinfo**——RFC 9110
规定 Host 头不得带 `user:pass@`。出现 `@` 时本函数不剥离也不报错，原样留在结果里；
需要拒绝这种输入的是调用方。

为什么必须有：Host 是客户端可控输入，会被拼进 `ToolRpcRequest.apiUrl` 喂给 SSRF
白名单（`url.includes(pattern)` 式匹配）。不规范化，`Host: LocalHost` 就绕过了针对
`localhost` 的限制。任何从客户端 host 字符串推身份的服务端 transport 都要先过这里。

与 `normalizeSocketAddress` 的分工：这里只管**写法**（大小写 / 尾点 / 默认端口），
不把回环别名塌成 `localhost`、不把 `0.0.0.0` 塌成 `*`——那是「是不是同一个监听底座」
的判定，归 `normalizeSocketAddress`。Host 头里的 `localhost` 与 `127.0.0.1` 在 vhost
语义下是两个不同的入口，塌掉就把虚拟主机判死。

## Parameters

### value

`string`

## Returns

`string`
