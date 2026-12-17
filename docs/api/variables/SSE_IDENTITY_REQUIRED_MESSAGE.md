[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / SSE\_IDENTITY\_REQUIRED\_MESSAGE

# Variable: SSE\_IDENTITY\_REQUIRED\_MESSAGE

> `const` **SSE\_IDENTITY\_REQUIRED\_MESSAGE**: `string`

Defined in: @isdk/ai-tools/packages/tool-event/dist/transports/pubsub.d.ts:74

The error an SSE stream request gets when the RPC transport it is served by has no
identity policy: there is no server-decided id to key the session on, so the stream
cannot be opened. The fix is one line, and it is the line that makes `$sub`/`$publish`
trustworthy too.
