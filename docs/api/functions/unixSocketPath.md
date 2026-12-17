[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / unixSocketPath

# Function: unixSocketPath()

> **unixSocketPath**(`uri`): `string` \| `undefined`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:811

从 canonical `unix:` URI 取回可直接 listen 的 socket 路径（按段 decode，`/`
仍是分隔符，段内 `%2F` 还原成字面斜杠）；不是 unix 地址时返回 undefined。

包内用（transport 拿 listen 参数时）：插件要原值的话，覆写 `getListenAddr()`
时报什么就是什么，不必自己解 URI。

## Parameters

### uri

`string`

## Returns

`string` \| `undefined`
