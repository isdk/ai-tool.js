[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / parseEventData

# Function: parseEventData()

> **parseEventData**(`raw`): `any`

Defined in: @isdk/ai-tools/packages/tool-event/dist/event-server-f\_i13ElV.d.ts:83

Decoding of an SSE `data:` payload.

The library publishes JSON, so a payload is normally parseable — but the
server side is not always this package: a plain `text/event-stream` endpoint,
a proxy, or a hand-written handler may send plain text. `JSON.parse` on that
throws, and the throw happens inside the EventSource dispatch path, where the
implementation reports it as a failed connection: one unparseable frame would
end the stream and every listener would lose the rest of the run.

So an unparseable payload is handed over verbatim instead.

## Parameters

### raw

`unknown`

The `data` field of a message event, as delivered by EventSource.

## Returns

`any`

The parsed payload, the raw string when it is not JSON, or
`undefined` when there is no payload.
