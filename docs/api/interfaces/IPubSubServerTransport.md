[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / IPubSubServerTransport

# Interface: IPubSubServerTransport

Defined in: @isdk/ai-tools/packages/tool-event/dist/browser-AWq-\_i3R.d.ts:318

Defines the interface for a server-side PubSub transport layer.

This abstraction allows the `EventServer` to operate independently of the
underlying real-time communication protocol (e.g., SSE, WebSockets, IPC).
An implementation of this interface is responsible for managing client
connections, subscriptions, and message passing.

## Properties

### connect

> **connect**: (`options?`) => [`PubSubServerSession`](PubSubServerSession.md)

Defined in: @isdk/ai-tools/packages/tool-event/dist/browser-AWq-\_i3R.d.ts:341

Connects a client, establishing a persistent communication channel.

This method is designed to be generic. Transport-specific details, such as
HTTP request/response objects, are passed inside the `options` parameter.
For protocols like SSE, initial events can be passed to be subscribed to at connection time.

#### Parameters

##### options?

A container for transport-specific parameters, including optional initial events.
  `identity` is the session this request belongs to, as decided by the RPC transport's
  `RpcIdentityPolicy` (`ctx.identity` on the call that opened the stream). A
  client-supplied `clientId` is not adopted — that is what keeps `$sub`/`$publish`
  from being aimed at someone else's session.

###### clientId?

`string`

**Deprecated**

Self-reported id; never adopted. Use `identity`.

###### events?

`string`[]

###### identity?

[`RpcIdentity`](RpcIdentity.md)

###### req

`any`

###### res

`any`

#### Returns

[`PubSubServerSession`](PubSubServerSession.md)

A `PubSubServerSession` object representing the newly connected client session.

***

### getSessionFromIdentity?

> `optional` **getSessionFromIdentity?**: (`identityId`) => [`PubSubServerSession`](PubSubServerSession.md) \| `undefined`

Defined in: @isdk/ai-tools/packages/tool-event/dist/browser-AWq-\_i3R.d.ts:414

Optional. Finds the session belonging to an identity the policy resolved — the
lookup `$sub`, `$unsub` and `$publish` should use (`ctx.identity.id`).

Preferred over `getSessionFromReq`, which reads a header the client wrote.

#### Parameters

##### identityId

`string`

#### Returns

[`PubSubServerSession`](PubSubServerSession.md) \| `undefined`

***

### ~~getSessionFromReq?~~

> `optional` **getSessionFromReq?**: (`req`) => [`PubSubServerSession`](PubSubServerSession.md) \| `undefined`

Defined in: @isdk/ai-tools/packages/tool-event/dist/browser-AWq-\_i3R.d.ts:425

Optional. Finds and returns a session based on a request object.
This is used by higher-level tools to find the correct session
for operations like adding a subscription via a generic RPC call.

#### Parameters

##### req

`any`

The request object (e.g., http.IncomingMessage or Electron.IpcMainEvent).

#### Returns

[`PubSubServerSession`](PubSubServerSession.md) \| `undefined`

The corresponding session, or undefined if not found.

#### Deprecated

The request carries a self-reported `rpc-client-id`; an identity policy
exists precisely so that value cannot select a session. Implement
`getSessionFromIdentity` instead.

***

### name

> `readonly` **name**: `string`

Defined in: @isdk/ai-tools/packages/tool-event/dist/browser-AWq-\_i3R.d.ts:322

A unique, human-readable name for the transport (e.g., 'sse', 'websocket').

***

### onConnection

> **onConnection**: (`cb`) => `void`

Defined in: @isdk/ai-tools/packages/tool-event/dist/browser-AWq-\_i3R.d.ts:394

Registers a callback to be invoked when a new client connection is established
and a session is created.

#### Parameters

##### cb

(`session`) => `void`

The callback function that receives the new `PubSubServerSession`.

#### Returns

`void`

***

### onDisconnect

> **onDisconnect**: (`cb`) => `void`

Defined in: @isdk/ai-tools/packages/tool-event/dist/browser-AWq-\_i3R.d.ts:400

Registers a callback to be invoked when a client disconnects.

#### Parameters

##### cb

(`session`) => `void`

The callback function that receives the `PubSubServerSession` of the
  disconnected client.

#### Returns

`void`

***

### onMessage?

> `optional` **onMessage?**: (`cb`) => `void`

Defined in: @isdk/ai-tools/packages/tool-event/dist/browser-AWq-\_i3R.d.ts:407

Optional. Registers a callback to handle incoming messages from clients.
This is only necessary for bidirectional transport protocols like WebSockets or IPC.

#### Parameters

##### cb

(`session`, `event`, `data`, `ctx?`) => `void`

The callback function that receives the session, event name, data, and context.

#### Returns

`void`

***

### protocol

> `readonly` **protocol**: `string`

Defined in: @isdk/ai-tools/packages/tool-event/dist/browser-AWq-\_i3R.d.ts:326

The protocol identifier.

***

### publish

> **publish**: (`event`, `data`, `target?`, `ctx?`) => `void`

Defined in: @isdk/ai-tools/packages/tool-event/dist/browser-AWq-\_i3R.d.ts:386

Publishes an event from the server to connected clients.

The transport implementation should handle broadcasting to all relevant
clients or targeting specific clients based on the `target` parameter.

#### Parameters

##### event

`string`

The name of the event to publish.

##### data

`any`

The payload for the event.

##### target?

Optional. Specifies the recipient(s) of the event.
  If omitted, the event is typically broadcast to all subscribed clients.

###### clientId?

`string` \| `string`[]

A single `PubSubClientId` or an array of IDs to
  send the event to.

##### ctx?

[`PubSubCtx`](../type-aliases/PubSubCtx.md)\<`any`\>

Optional context for the PubSub operation.

#### Returns

`void`

***

### subscribe

> **subscribe**: (`session`, `events`) => `void`

Defined in: @isdk/ai-tools/packages/tool-event/dist/browser-AWq-\_i3R.d.ts:360

Subscribes a client session to one or more events.

Note: Not all transports may support subscribing to new events after the
initial connection. For transports like SSE, this might be a no-op or
throw an error.

#### Parameters

##### session

[`PubSubServerSession`](PubSubServerSession.md)

The `PubSubServerSession` of the client.

##### events

`string`[]

An array of event names to subscribe to.

#### Returns

`void`

***

### unsubscribe

> **unsubscribe**: (`session`, `events`) => `void`

Defined in: @isdk/ai-tools/packages/tool-event/dist/browser-AWq-\_i3R.d.ts:371

Unsubscribes a client session from one or more events.

Note: Not all transports may support unsubscribing from events after the
initial connection. For transports like SSE, this might be a no-op or
throw an error.

#### Parameters

##### session

[`PubSubServerSession`](PubSubServerSession.md)

The `PubSubServerSession` of the client.

##### events

`string`[]

An array of event names to unsubscribe from.

#### Returns

`void`
