[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / SSEChannel

# Class: SSEChannel

Defined in: @isdk/ai-tools/packages/tool-event/dist/index.d.ts:35

A class for creating Server-Sent Events (SSE) channels.

## Example

```ts
const sseChannel = new SSEChannel({ pingInterval: 5000 })
sseChannel.publish('Hello, world!', 'greeting')
```

## Constructors

### Constructor

> **new SSEChannel**(`options?`): `SSEChannel`

Defined in: @isdk/ai-tools/packages/tool-event/dist/index.d.ts:94

Creates a new SSE channel.

#### Parameters

##### options?

`Record`\<`string`, `any`\>

The options for the SSE channel.

#### Returns

`SSEChannel`

## Properties

### \_active

> **\_active**: `boolean`

Defined in: @isdk/ai-tools/packages/tool-event/dist/index.d.ts:36

***

### clients

> **clients**: `Map`\<`string`, [`SSEClient`](../type-aliases/SSEClient.md)\>

Defined in: @isdk/ai-tools/packages/tool-event/dist/index.d.ts:37

***

### messages

> **messages**: `Record`\<`string`, `any`\>[]

Defined in: @isdk/ai-tools/packages/tool-event/dist/index.d.ts:38

***

### nextID

> **nextID**: `number`

Defined in: @isdk/ai-tools/packages/tool-event/dist/index.d.ts:39

***

### options

> **options**: `Record`\<`string`, `any`\>

Defined in: @isdk/ai-tools/packages/tool-event/dist/index.d.ts:40

***

### pingTimer?

> `optional` **pingTimer?**: `Timeout`

Defined in: @isdk/ai-tools/packages/tool-event/dist/index.d.ts:41

***

### resumable

> **resumable**: `Map`\<`string`, \{ `events?`: `Events`; `expiresAt`: `number`; \}\>

Defined in: @isdk/ai-tools/packages/tool-event/dist/index.d.ts:47

Sessions whose state survives a drop, keyed by the identity id the policy assigned.
The live connection is gone as soon as the socket closes, so this is what carries
over: the subscription list the session had, plus the window in which it may be.

## Accessors

### active

#### Get Signature

> **get** **active**(): `boolean`

Defined in: @isdk/ai-tools/packages/tool-event/dist/index.d.ts:59

Gets the active status of the channel.

##### Returns

`boolean`

True if the channel is active, false otherwise.

#### Set Signature

> **set** **active**(`v`): `void`

Defined in: @isdk/ai-tools/packages/tool-event/dist/index.d.ts:60

##### Parameters

###### v

`boolean`

##### Returns

`void`

## Methods

### clearClients()

> **clearClients**(): `void`

Defined in: @isdk/ai-tools/packages/tool-event/dist/index.d.ts:190

Disconnects all clients from the SSE channel.

#### Returns

`void`

***

### closeSession()

> **closeSession**(`c`, `reason?`): `void`

Defined in: @isdk/ai-tools/packages/tool-event/dist/index.d.ts:178

End a session the *server* decided to end (`session.close()`), as opposed to a
drop. With `closeSignal` on, the client is told first, so its stream can go
CLOSED instead of reconnecting into a session that is already gone.

The resume window is left as a drop leaves it: a client that has not opted into
`closeSignal` behaves exactly as before and resumes, and one that has opted in
never asks. Closing the window here would change the behaviour of clients that
did not opt in.

#### Parameters

##### c

[`SSEClient`](../type-aliases/SSEClient.md)

The client whose session ends.

##### reason?

[`PubSubSessionCloseReason`](../type-aliases/PubSubSessionCloseReason.md)

Carried on the notice; see [PubSubSessionCloseReason](../type-aliases/PubSubSessionCloseReason.md).

#### Returns

`void`

***

### connect()

> **connect**(`req`, `res`, `events?`, `identity?`): [`SSEClient`](../type-aliases/SSEClient.md)

Defined in: @isdk/ai-tools/packages/tool-event/dist/index.d.ts:150

Establishes a new SSE connection with a client and adds it to the channel.

#### Parameters

##### req

`IncomingMessage`

The incoming HTTP request from the client.

##### res

`ServerResponse`

The server response object used to send events to the client.

##### events?

`Events`

An array of event names or patterns that the client wants to subscribe to.
  For a resumed session this is ignored: the list the session had at the drop is the
  live truth (it absorbed every `$sub`/`$unsub`), while a reconnect URL only carries
  the list from the *first* connect.

##### identity?

[`RpcIdentity`](../interfaces/RpcIdentity.md)

The session this request belongs to, as decided by the RPC
  transport's `RpcIdentityPolicy` (`ctx.identity` on the `list` call that opened the
  stream). Required: the channel never resolves identity itself, because a second
  `match` would spend the resume credential twice and could land on a different
  session than the control plane did. A client-supplied id is not a valid input here
  — that is what keeps `$sub`/`$publish` from being aimed at someone else's session.
  For a mount outside the RPC transport, get this from `resolveSSEIdentity`.

#### Returns

[`SSEClient`](../type-aliases/SSEClient.md)

The newly created client object representing the connected client.

A session has one live stream. A connection that resumes a session whose stream is
still live takes it over: the replaced stream is closed, so a publish is delivered
once under that clientId and the session registry keeps pointing at the live stream.

#### Throws

An error if the channel is closed or if no identity was supplied.

***

### disconnect()

> **disconnect**(`c`): `void`

Defined in: @isdk/ai-tools/packages/tool-event/dist/index.d.ts:186

Disconnects a client from the SSE channel and cleans up resources.

A drop: no close notice, because the session stays resumable. Use
[closeSession](#closesession) when the session itself is over.

#### Parameters

##### c

[`SSEClient`](../type-aliases/SSEClient.md)

The client to disconnect.

#### Returns

`void`

***

### getClient()

> **getClient**(`clientId`): [`SSEClient`](../type-aliases/SSEClient.md) \| `undefined`

Defined in: @isdk/ai-tools/packages/tool-event/dist/index.d.ts:126

Finds a client instance by its unique ID.

#### Parameters

##### clientId

`string`

The unique ID of the client.

#### Returns

[`SSEClient`](../type-aliases/SSEClient.md) \| `undefined`

The matching SSEClient, or undefined if not found.

***

### getSubscriberCount()

> **getSubscriberCount**(): `number`

Defined in: @isdk/ai-tools/packages/tool-event/dist/index.d.ts:200

Gets the number of clients subscribed to the SSE channel.

#### Returns

`number`

- Returns the number of clients.

***

### isResumable()

> **isResumable**(`clientId`): `boolean`

Defined in: @isdk/ai-tools/packages/tool-event/dist/index.d.ts:52

A session is resumable while its window is open.

#### Parameters

##### clientId

`string`

#### Returns

`boolean`

***

### listClients()

> **listClients**(): `Record`\<`string`, `number`\>

Defined in: @isdk/ai-tools/packages/tool-event/dist/index.d.ts:195

Lists the clients connected to the SSE channel grouped by IP address.

#### Returns

`Record`\<`string`, `number`\>

- Returns an object where the keys are the IP addresses and the values are the number of clients connected from each IP.

***

### publish()

> **publish**(`data?`, `eventName?`, `target?`): `number` \| `undefined`

Defined in: @isdk/ai-tools/packages/tool-event/dist/index.d.ts:104

Publishes data to the channel.

#### Parameters

##### data?

`string` \| `Record`\<`string`, `any`\>

The data to send. Can be a string or a serializable object.

##### eventName?

`string`

Optional name for the event.

##### target?

Optional. If provided, the message will be sent only to clients with matching `clientId`s, bypassing event subscriptions.

###### clientId?

`string` \| `string`[]

#### Returns

`number` \| `undefined`

The ID of the message, or `undefined` if no message was sent.

#### Throws

An error if the channel is closed.

***

### subscribe()

> **subscribe**(`clientId`, `events`): `boolean`

Defined in: @isdk/ai-tools/packages/tool-event/dist/index.d.ts:113

Adds event subscriptions to an active client.

#### Parameters

##### clientId

`string`

The ID of the client to modify.

##### events

`Events`

An array of event names or patterns to add.

#### Returns

`boolean`

`true` if the client was found and updated, otherwise `false`.

***

### unsubscribe()

> **unsubscribe**(`clientId`, `events`): `boolean`

Defined in: @isdk/ai-tools/packages/tool-event/dist/index.d.ts:120

Removes event subscriptions from an active client.

#### Parameters

##### clientId

`string`

The ID of the client to modify.

##### events

`Events`

An array of event names or patterns to remove.

#### Returns

`boolean`

`true` if the client was found and updated, otherwise `false`.
