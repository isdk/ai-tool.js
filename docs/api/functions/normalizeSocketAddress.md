[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / normalizeSocketAddress

# Function: normalizeSocketAddress()

> **normalizeSocketAddress**(`value`): `string`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:760

把底座的任意写法**规范化**成同一个地址 URI：只处理写法，不预测冲突。

输入可以是监听前的声明（`http://localhost:3000/api`）、内核观测值
（`127.0.0.1:3000`、裸 socket 路径），输出只留 scheme + authority（路径、尾斜杠、
默认端口全部去掉）。同一个 socket 的不同写法必须相等：`127.0.0.1` ≡ `localhost`、
`0.0.0.0` ≡ `*`；不同底座必须不相等（`*:3000` ≠ `localhost:3000`，否则 vhost 判死）。

对外导出：任何监听 TCP/unix 的 transport（如 `tool-rpc-fastify`）都要过它，两边才能
对上同一个归属登记 key。名字里的 socket 指“监听底座”，不是“只能 unix”。

## Parameters

### value

`string`

## Returns

`string`
