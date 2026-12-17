[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / resolveSSEIdentity

# Function: resolveSSEIdentity()

> **resolveSSEIdentity**(`policy`, `ctx`): `Promise`\<[`RpcIdentity`](../interfaces/RpcIdentity.md)\>

Defined in: @isdk/ai-tools/packages/tool-event/dist/index.d.ts:280

Run the policy once for a mount that is not served by the RPC transport.

`match` then `assign`, exactly as the transport pipeline does, both awaited (a policy
may fetch a JWKS or hit a database). When `ctx.credential` is not supplied it is read
off the request with `readSSESessionCredential`, which is the SSE wire form.

Pass the result to `SSEChannel.connect` / `SseServerPubSubTransport.connect`. Do not
call this from a channel that is already behind the RPC transport: `ctx.identity` is
the resolved answer, and resolving again spends the credential a second time.

## Parameters

### policy

[`RpcIdentityPolicy`](../interfaces/RpcIdentityPolicy.md)

### ctx

[`RpcIdentityContext`](../interfaces/RpcIdentityContext.md)\<`IncomingMessage`\>

## Returns

`Promise`\<[`RpcIdentity`](../interfaces/RpcIdentity.md)\>
