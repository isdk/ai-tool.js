[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / IPubSubClientTransport

# Interface: IPubSubClientTransport

Defined in: @isdk/ai-tools/packages/tool-event/dist/browser-AWq-\_i3R.d.ts:230

Defines the interface for a client-side PubSub transport.

This abstraction is responsible for creating and managing the connection
stream (`PubSubClientStream`) to the server.

## Properties

### connect

> **connect**: (`url`, `params?`) => [`PubSubClientStream`](PubSubClientStream.md) \| `Promise`\<[`PubSubClientStream`](PubSubClientStream.md)\>

Defined in: @isdk/ai-tools/packages/tool-event/dist/browser-AWq-\_i3R.d.ts:238

Establishes a connection to a server endpoint.

#### Parameters

##### url

`string`

The full URL of the endpoint, or a path relative to the `apiRoot` that may have been configured on the transport.

##### params?

`any`

Optional parameters for the connection, which might include
  things like authentication tokens, initial subscription topics, or a client ID.

#### Returns

[`PubSubClientStream`](PubSubClientStream.md) \| `Promise`\<[`PubSubClientStream`](PubSubClientStream.md)\>

A `PubSubClientStream` instance that represents the active connection.

***

### disconnect?

> `optional` **disconnect?**: (`stream`) => `void`

Defined in: @isdk/ai-tools/packages/tool-event/dist/browser-AWq-\_i3R.d.ts:246

Optional. Disconnects a given stream.
While the `close` method exists on the stream itself, placing `disconnect`
on the transport can be semantically clearer in some architectures.
By default, this should delegate to `stream.close()`.

#### Parameters

##### stream

[`PubSubClientStream`](PubSubClientStream.md)

The stream to disconnect.

#### Returns

`void`

***

### setApiRoot?

> `optional` **setApiRoot?**: (`apiRoot`) => `void`

Defined in: @isdk/ai-tools/packages/tool-event/dist/browser-AWq-\_i3R.d.ts:259

Optional. Configures the transport with a base URL.
If implemented, this allows the transport to resolve relative paths
passed to the `connect` method.

It applies to the connections made after it: a stream keeps the endpoint it was
created with, so switching mid-life leaves live streams on the old one (on
Electron that also means their own channels, listeners and close notice — each
namespace is a separate session there).

#### Parameters

##### apiRoot

`string`

The base URL for the API.

#### Returns

`void`
