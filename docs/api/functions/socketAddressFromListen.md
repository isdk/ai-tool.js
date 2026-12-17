[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / socketAddressFromListen

# Function: socketAddressFromListen()

> **socketAddressFromListen**(`observed`): `string` \| `undefined`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:876

监听**后**的底座地址：把内核观测值换成与 `socketAddressFromBind()` 同一个 URI。

观测值的形状按底座与框架而变（均实测）：
 - Node `server.address()`：TCP 给 `{ address, port }`，unix 给**裸路径字符串**
 - Fastify `listen()`：TCP 给 `http://…` URL 字符串，unix 给裸 socket 路径
所以字符串分支不能假定它是 URL：有 `scheme://` 就当地址，没有就是文件系统路径。

两个分支都要过规范化，否则 `127.0.0.1` 观测与 `localhost` 声明对不上 key，
`port: 0` 之后池里多出一个假底座（下一个按声明地址复用它的实例会 ECONNREFUSED）。

返回 undefined 表示拿不到观测（尚未监听、或形状不认识），调用方沿用声明地址。

## Parameters

### observed

`unknown`

## Returns

`string` \| `undefined`
