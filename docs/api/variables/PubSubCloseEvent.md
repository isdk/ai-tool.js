[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / PubSubCloseEvent

# Variable: PubSubCloseEvent

> `const` **PubSubCloseEvent**: `"close"` = `"close"`

Defined in: @isdk/ai-tools/packages/tool-event/dist/browser-AWq-\_i3R.d.ts:46

Base name of the "this session has ended" notice.

A transport prefixes or namespaces it as its wire requires — see
[SSE\_CLOSE\_EVENT](SSE_CLOSE_EVENT.md) for SSE, and `pubsub-close:{namespace}` for Electron.
It is deliberately not a name the client's event dispatcher sees on SSE unless
`closeSignal` is enabled: an application event called `close` must not be
mistaken for a session teardown.
