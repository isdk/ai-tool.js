[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / SSE\_RESUME\_LAST\_EVENT\_QUERY

# Variable: SSE\_RESUME\_LAST\_EVENT\_QUERY

> `const` **SSE\_RESUME\_LAST\_EVENT\_QUERY**: `"last_event_id"` = `"last_event_id"`

Defined in: @isdk/ai-tools/packages/tool-event/dist/index.d.ts:238

Query param carrying the last event id a resumed stream saw.

A reconnecting `EventSource` reports it in the `last-event-id` header, but a
resumed stream is a *new* EventSource (the credential has to ride in the URL) and
the `eventsource` implementation exposes no way to set that header — so the id is
handed over in the URL and the channel reads it where it reads the header.
