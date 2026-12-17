[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / PubSubStreamTeardown

# Type Alias: PubSubStreamTeardown

> **PubSubStreamTeardown** = (`notifyPeer`) => `void`

Defined in: @isdk/ai-tools/packages/tool-event/dist/browser-AWq-\_i3R.d.ts:88

Take one client stream down.

## Parameters

### notifyPeer

`boolean`

False when the server already ended the session (its notice
  is what got us here). Telling it again would decrement the count of a session
  this stream no longer belongs to — possibly one a later `connect()` created
  under the same peer id — which is how a stale stream ends a live session.

## Returns

`void`
