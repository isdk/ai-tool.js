[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / PubSubSessionCloseReason

# Type Alias: PubSubSessionCloseReason

> **PubSubSessionCloseReason** = `"server"` \| `"navigation"` \| `"client-gone"` \| `"transport-cleanup"` \| `string` & `object`

Defined in: @isdk/ai-tools/packages/tool-event/dist/browser-AWq-\_i3R.d.ts:75

Why the server ended a session.

The values here are transport-neutral; a transport may add its own (the union
stays open with `string & {}`) — `@isdk/tool-electron` reports `window-destroyed`
and `renderer-gone` alongside these.

- `server` — application code called `session.close()`.
- `navigation` — the client's document/context was replaced (a renderer reload,
  a main-frame navigation), which destroys its streams without any goodbye.
- `client-gone` — the client endpoint vanished, generically. A transport that can
  tell the cases apart names them itself (Electron: `window-destroyed` and
  `renderer-gone`); one that cannot tell a vanished client from a dropped
  connection does not announce it at all (SSE: a drop is resumable, so it is not
  a close).
- `transport-cleanup` — the server transport itself was torn down while the
  session was still live.

A close the client asked for itself carries no notice at all: it already knows.
