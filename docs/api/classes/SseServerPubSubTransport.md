[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / SseServerPubSubTransport

# Class: SseServerPubSubTransport

Defined in: @isdk/ai-tools/packages/tool-event/dist/transports/pubsub.d.ts:31

Defines the interface for a server-side PubSub transport layer.

This abstraction allows the `EventServer` to operate independently of the
underlying real-time communication protocol (e.g., SSE, WebSockets, IPC).
An implementation of this interface is responsible for managing client
connections, subscriptions, and message passing.

## Implements

- [`IPubSubServerTransport`](../interfaces/IPubSubServerTransport.md)

## Constructors

### Constructor

> **new SseServerPubSubTransport**(`options?`): `SseServerPubSubTransport`

Defined in: @isdk/ai-tools/packages/tool-event/dist/transports/pubsub.d.ts:39

#### Parameters

##### options?

[`SseServerPubSubTransportOptions`](../interfaces/SseServerPubSubTransportOptions.md)

#### Returns

`SseServerPubSubTransport`

## Properties

### name

> `readonly` **name**: `"sse"` = `"sse"`

Defined in: @isdk/ai-tools/packages/tool-event/dist/transports/pubsub.d.ts:32

A unique, human-readable name for the transport (e.g., 'sse', 'websocket').

#### Implementation of

[`IPubSubServerTransport`](../interfaces/IPubSubServerTransport.md).[`name`](../interfaces/IPubSubServerTransport.md#name)

***

### protocol

> `readonly` **protocol**: `"sse"`

Defined in: @isdk/ai-tools/packages/tool-event/dist/transports/pubsub.d.ts:33

The protocol identifier.

#### Implementation of

[`IPubSubServerTransport`](../interfaces/IPubSubServerTransport.md).[`protocol`](../interfaces/IPubSubServerTransport.md#protocol)

## Methods

### connect()

> **connect**(`options?`): [`PubSubServerSession`](../interfaces/PubSubServerSession.md)

Defined in: @isdk/ai-tools/packages/tool-event/dist/transports/pubsub.d.ts:40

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

Deprecated: a client-supplied id is never adopted. See `identity`.

###### events?

`string`[]

###### identity?

[`RpcIdentity`](../interfaces/RpcIdentity.md)

The session this request belongs to, as decided by the RPC transport (`ctx.identity`).

###### req

`IncomingMessage`

###### res

`ServerResponse`

#### Returns

[`PubSubServerSession`](../interfaces/PubSubServerSession.md)

A `PubSubServerSession` object representing the newly connected client session.

#### Implementation of

[`IPubSubServerTransport`](../interfaces/IPubSubServerTransport.md).[`connect`](../interfaces/IPubSubServerTransport.md#connect)

***

### getSessionFromIdentity()

> **getSessionFromIdentity**(`identityId?`): [`PubSubServerSession`](../interfaces/PubSubServerSession.md) \| `undefined`

Defined in: @isdk/ai-tools/packages/tool-event/dist/transports/pubsub.d.ts:53

The session belonging to an identity the policy resolved — the lookup `$sub`,
`$unsub` and `$publish` should use.

#### Parameters

##### identityId?

`string`

#### Returns

[`PubSubServerSession`](../interfaces/PubSubServerSession.md) \| `undefined`

#### Implementation of

[`IPubSubServerTransport`](../interfaces/IPubSubServerTransport.md).[`getSessionFromIdentity`](../interfaces/IPubSubServerTransport.md#getsessionfromidentity)

***

### ~~getSessionFromReq()~~

> **getSessionFromReq**(`req`): [`PubSubServerSession`](../interfaces/PubSubServerSession.md) \| `undefined`

Defined in: @isdk/ai-tools/packages/tool-event/dist/transports/pubsub.d.ts:59

#### Parameters

##### req

`IncomingMessage`

#### Returns

[`PubSubServerSession`](../interfaces/PubSubServerSession.md) \| `undefined`

#### Deprecated

Reads the self-reported `rpc-client-id` header, which is the value an
identity policy exists to stop trusting. Use `getSessionFromIdentity(ctx.identity.id)`;
with no policy installed, `ctx.clientId` carries the same header value anyway.

#### Implementation of

[`IPubSubServerTransport`](../interfaces/IPubSubServerTransport.md).[`getSessionFromReq`](../interfaces/IPubSubServerTransport.md#getsessionfromreq)

***

### onConnection()

> **onConnection**(`cb`): `void`

Defined in: @isdk/ai-tools/packages/tool-event/dist/transports/pubsub.d.ts:65

Registers a callback to be invoked when a new client connection is established
and a session is created.

#### Parameters

##### cb

(`s`) => `void`

The callback function that receives the new `PubSubServerSession`.

#### Returns

`void`

#### Implementation of

[`IPubSubServerTransport`](../interfaces/IPubSubServerTransport.md).[`onConnection`](../interfaces/IPubSubServerTransport.md#onconnection)

***

### onDisconnect()

> **onDisconnect**(`cb`): `void`

Defined in: @isdk/ai-tools/packages/tool-event/dist/transports/pubsub.d.ts:66

Registers a callback to be invoked when a client disconnects.

#### Parameters

##### cb

(`s`) => `void`

The callback function that receives the `PubSubServerSession` of the
  disconnected client.

#### Returns

`void`

#### Implementation of

[`IPubSubServerTransport`](../interfaces/IPubSubServerTransport.md).[`onDisconnect`](../interfaces/IPubSubServerTransport.md#ondisconnect)

***

### publish()

> **publish**(`event`, `data`, `target?`): `void`

Defined in: @isdk/ai-tools/packages/tool-event/dist/transports/pubsub.d.ts:62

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

#### Returns

`void`

#### Implementation of

[`IPubSubServerTransport`](../interfaces/IPubSubServerTransport.md).[`publish`](../interfaces/IPubSubServerTransport.md#publish)

***

### subscribe()

> **subscribe**(`session`, `events`): `void`

Defined in: @isdk/ai-tools/packages/tool-event/dist/transports/pubsub.d.ts:60

Subscribes a client session to one or more events.

Note: Not all transports may support subscribing to new events after the
initial connection. For transports like SSE, this might be a no-op or
throw an error.

#### Parameters

##### session

[`PubSubServerSession`](../interfaces/PubSubServerSession.md)

The `PubSubServerSession` of the client.

##### events

`string`[]

An array of event names to subscribe to.

#### Returns

`void`

#### Implementation of

[`IPubSubServerTransport`](../interfaces/IPubSubServerTransport.md).[`subscribe`](../interfaces/IPubSubServerTransport.md#subscribe)

***

### unsubscribe()

> **unsubscribe**(`session`, `events`): `void`

Defined in: @isdk/ai-tools/packages/tool-event/dist/transports/pubsub.d.ts:61

Unsubscribes a client session from one or more events.

Note: Not all transports may support unsubscribing from events after the
initial connection. For transports like SSE, this might be a no-op or
throw an error.

#### Parameters

##### session

[`PubSubServerSession`](../interfaces/PubSubServerSession.md)

The `PubSubServerSession` of the client.

##### events

`string`[]

An array of event names to unsubscribe from.

#### Returns

`void`

#### Implementation of

[`IPubSubServerTransport`](../interfaces/IPubSubServerTransport.md).[`unsubscribe`](../interfaces/IPubSubServerTransport.md#unsubscribe)
