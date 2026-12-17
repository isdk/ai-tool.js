[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / PubSubStreamRegistry

# Class: PubSubStreamRegistry

Defined in: @isdk/ai-tools/packages/tool-event/dist/browser-AWq-\_i3R.d.ts:108

Every stream sharing one peer session, so a session-level close can close them all
at once and transport teardown can release them too.

One registry per session, not one per transport. Streams of one session usually
share a peer (one `WebContents`, one SSE stream per `connect()`), so the notice
arrives once and applies to all of them — but a client transport that serves more
than one namespace (`ElectronClientPubSubTransport` after a mid-life
`setApiRoot()`) holds several sessions on one window, and keeps a registry per
namespace: a notice for one session must not close the others, and closing their
streams on its behalf would leave the peer's count for those sessions unreleasable.
Keeping the set here rather than in each transport is what stops the two ends from
drifting apart: a transport that forgets one stream leaves a renderer whose
`readyState` still says OPEN.

A teardown is expected to be idempotent (guard on its own closed state): a later
`stream.close()` reaches it again, and a teardown that unregisters itself races
nothing, because [closeAll](#closeall) already dropped it.

## Constructors

### Constructor

> **new PubSubStreamRegistry**(): `PubSubStreamRegistry`

#### Returns

`PubSubStreamRegistry`

## Accessors

### size

#### Get Signature

> **get** **size**(): `number`

Defined in: @isdk/ai-tools/packages/tool-event/dist/browser-AWq-\_i3R.d.ts:122

Streams still tracked.

##### Returns

`number`

## Methods

### closeAll()

> **closeAll**(`notifyPeer`): `void`

Defined in: @isdk/ai-tools/packages/tool-event/dist/browser-AWq-\_i3R.d.ts:120

Close every tracked stream. Iterates a copy: a teardown unregisters itself.

#### Parameters

##### notifyPeer

`boolean`

See [PubSubStreamTeardown](../type-aliases/PubSubStreamTeardown.md). `false` after the server
  told us; `true` when we are the ones giving up (transport cleanup).

#### Returns

`void`

***

### register()

> **register**(`teardown`): () => `void`

Defined in: @isdk/ai-tools/packages/tool-event/dist/browser-AWq-\_i3R.d.ts:111

Track a stream's teardown. Returns the unregister function.

#### Parameters

##### teardown

[`PubSubStreamTeardown`](../type-aliases/PubSubStreamTeardown.md)

#### Returns

() => `void`

***

### unregister()

> **unregister**(`teardown`): `void`

Defined in: @isdk/ai-tools/packages/tool-event/dist/browser-AWq-\_i3R.d.ts:113

Stop tracking a teardown (a stream that closed on its own).

#### Parameters

##### teardown

[`PubSubStreamTeardown`](../type-aliases/PubSubStreamTeardown.md)

#### Returns

`void`
