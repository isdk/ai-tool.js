[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / toEventMatcher

# Function: toEventMatcher()

> **toEventMatcher**(`pattern`): `string` \| `RegExp`

Defined in: @isdk/ai-tools/packages/tool-event/dist/event-server-f\_i13ElV.d.ts:54

Normalizes any event pattern into something safe to match event names with.

`normalizeEventPattern` keeps the flags as written, and `RegExp.prototype.test`
is stateful for the `g` and `y` flags: it advances `lastIndex`, so a pattern
like `/^a-.*$/g` matches every other candidate name. Matching here is a
pure yes/no question per event name, so those two flags are dropped; every
other flag (`i`, `m`, `s`, `u`, `d`) is preserved.

## Parameters

### pattern

`string` \| `RegExp`

A pattern: an event name, a string-form regex, or a RegExp.

## Returns

`string` \| `RegExp`

The event name as-is, or a stateless RegExp for matching.
