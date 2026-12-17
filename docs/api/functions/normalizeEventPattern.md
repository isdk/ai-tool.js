[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / normalizeEventPattern

# Function: normalizeEventPattern()

> **normalizeEventPattern**(`pattern`): `string` \| `RegExp`

Defined in: @isdk/ai-tools/packages/tool-event/dist/event-server-f\_i13ElV.d.ts:41

Normalizes an event pattern string.

If the string is a string-form regex (starting and ending with `/`),
it is converted to a RegExp object. Otherwise returns as-is.

This matches events-ex behavior.

## Parameters

### pattern

`string`

The event pattern string to normalize.

## Returns

`string` \| `RegExp`

A RegExp object or the original string.
