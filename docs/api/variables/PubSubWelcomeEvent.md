[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / PubSubWelcomeEvent

# Variable: PubSubWelcomeEvent

> `const` **PubSubWelcomeEvent**: `"welcome"` = `"welcome"`

Defined in: @isdk/ai-tools/packages/tool-event/dist/browser-AWq-\_i3R.d.ts:36

Name the server answers a connect with, carrying the session identity only the
server can know (a `webContents.id`, an identity-policy-assigned id, ...).

On SSE it is an *event name* on the stream; on Electron it is a *channel-name
suffix* (`pubsub-welcome:{namespace}`), which keeps it out of the application's
event namespace. Same purpose, different layer of the wire.
