[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / eventPatternKey

# Function: eventPatternKey()

> **eventPatternKey**(`pattern`): `string`

Defined in: @isdk/ai-tools/packages/tool-event/dist/event-server-f\_i13ElV.d.ts:65

The key a pattern is tracked by: its source text.

A string pattern and the regex form of the same source, e.g. `'group:.*'` and
`/group:.*$/`, are the same subscription, so exact and regex forms of one
pattern share a key and dedupe against each other.

## Parameters

### pattern

`string` \| `RegExp`

A pattern: an event name, a string-form regex, or a RegExp.

## Returns

`string`

The string used to identify this pattern.
