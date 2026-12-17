[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / toDateTime

# Function: toDateTime()

> **toDateTime**(`date`): `Date` \| `undefined`

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/to-datetime.ts:107](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/to-datetime.ts#L107)

Converts a date value of various types into a `Date` object.

This is a safe conversion wrapper that accepts ISO strings,
numeric timestamps (milliseconds since epoch), and existing `Date` instances.
Invalid inputs return an **Invalid Date** (a `Date` whose `getTime()` is `NaN`)
rather than throwing.

## Parameters

### date

`string` \| `number` \| `Date`

The date value to convert:
  - `string` : Parsed as an ISO 8601 date string via `parseISO`.
  - `number` : Interpreted as milliseconds since Unix epoch (like `new Date(timestamp)`).
  - `Date`   : Returned as-is (same reference).

## Returns

`Date` \| `undefined`

A `Date` instance, or an **Invalid Date** if the input cannot be parsed.

## Remarks

If `parseISO` or `new Date(timestamp)` throws (rare), the error is swallowed and
logged to `console.error`, and the function returns an **Invalid Date**.

## Example

```ts
// From ISO string
toDateTime('2024-01-15T10:30:00.000Z')
// => Date (2024-01-15T10:30:00.000Z)

// From timestamp
toDateTime(1705312200000)
// => Date (2024-01-15T10:30:00.000Z)

// From existing Date (returns same reference)
const d = new Date()
toDateTime(d) === d
// => true

// Invalid input (returns Invalid Date, not undefined)
toDateTime('not-a-date')
// => Date (Invalid)
```
