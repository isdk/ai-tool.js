[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / SseClientPubSubTransportOptions

# Interface: SseClientPubSubTransportOptions

Defined in: @isdk/ai-tools/packages/tool-event/dist/browser-AWq-\_i3R.d.ts:455

Server-Sent Events client transport.

Implements the `IPubSubClientTransport` interface using the browser's
`EventSource` API (or the `eventsource` npm package in Node.js).

The stream is opened as a GET request to the endpoint, with the subscription
list encoded in the query string. The server answers with a `welcome` event
carrying the session id, which the stream exposes as `clientId`.

SSE is unidirectional: the client cannot send over this connection, so
`send` is not implemented and control messages go over the RPC transport.

Reconnection: the EventSource implementation reconnects on its own, to the
same URL. When the server issues a resume credential in the `welcome` event,
this transport re-opens the stream carrying it, so the drop resumes the same
session — same clientId, same subscription list — instead of starting a new
one. Listeners registered on the stream are replayed onto the new connection.

Server-ended sessions: SSE has no channel of its own, so a server-side
`session.close()` is otherwise indistinguishable from a dropped connection and
gets resumed. With `closeSignal: true` the client honours the `$close` frame the
server sends first: the stream goes CLOSED, `closeReason` reports why, and no
reconnect is attempted. Off by default, matching the server's `closeSignal`
default — an application that never enabled either keeps today's behaviour, and
an application event named `close` is never mistaken for a teardown.

## Properties

### closeSignal?

> `optional` **closeSignal?**: `boolean`

Defined in: @isdk/ai-tools/packages/tool-event/dist/browser-AWq-\_i3R.d.ts:461

Honour the server's `$close` frame (see [SSE\_CLOSE\_EVENT](../variables/SSE_CLOSE_EVENT.md)): close the
stream and stop reconnecting. Default `false`. Enable it together with the
server's `closeSignal`.
