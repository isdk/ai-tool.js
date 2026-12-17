[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / RPC\_SPECIAL\_ACTIONS

# Variable: RPC\_SPECIAL\_ACTIONS

> `const` **RPC\_SPECIAL\_ACTIONS**: `object`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:18

协议自己占用的 act 名（issue #15）。它们跟 `req-id`、`rpc-act` 一样是线协议的一部分：
改名字就是改协议，客户端、端点方法名、文档必须同时改。

端点那边的方法名没法用常量（路由是按方法名反查 act 的），所以两者靠
`test/reserved-names.test.ts` 钉在一起。

## Type Declaration

### CANCEL

> `readonly` **CANCEL**: `"$cancel"`

客户端取消一个在途/后台任务：`POST /rpcTask/:resId?act=$cancel`
