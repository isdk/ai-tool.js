[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / SseServerPubSubTransportOptions

# Interface: SseServerPubSubTransportOptions

Defined in: @isdk/ai-tools/packages/tool-event/dist/transports/pubsub.d.ts:7

## Properties

### channelOptions?

> `optional` **channelOptions?**: `Record`\<`string`, `any`\>

Defined in: @isdk/ai-tools/packages/tool-event/dist/transports/pubsub.d.ts:18

Passed through to the underlying `SSEChannel` (pingInterval, resumeWindow, ...).

***

### closeSignal?

> `optional` **closeSignal?**: `false` \| `"server"` \| `"server+reset"`

Defined in: @isdk/ai-tools/packages/tool-event/dist/transports/pubsub.d.ts:29

Announce a server-ended session on the stream with a `$close` frame before the
response ends (`'server'`), and a channel reset too (`'server+reset'`). Default
`false`: SSE's answer to `session.close()` is otherwise "the stream dropped",
which a reconnecting client resumes as if nothing happened. The client has to
opt in as well (`new SseClientPubSubTransport({ closeSignal: true })`).

Shorthand for `channelOptions: { closeSignal }`; the channel option wins if both
are given.

***

### revoke?

> `optional` **revoke?**: (`identityId`) => `void`

Defined in: @isdk/ai-tools/packages/tool-event/dist/transports/pubsub.d.ts:16

Called with a session id when the channel is reset and that session may no longer be
resumed. Wire it to the identity policy installed on the RPC transport
(`(id) => identity.revoke?.(id)`) so a reset does not leave credentials behind.

The transport holds no policy of its own: identity is decided once, by the RPC
transport's `RpcIdentityPolicy`, and handed to `connect()` as `ctx.identity`.

#### Parameters

##### identityId

`string`

#### Returns

`void`
