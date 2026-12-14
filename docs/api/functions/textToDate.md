[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / textToDate

# Function: textToDate()

> **textToDate**(`date`, `format?`): `Date`

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/to-datetime.ts:151](https://github.com/isdk/ai-tool.js/blob/7754b309213a892d475e36fe0477381bb0eb13c1/src/utils/to-datetime.ts#L151)

Parses a formatted date string into a `Date` object using a specified format.

This is a thin wrapper around `date-fns`'s `parse` function.
If no format is provided, the current global default format
(see [DefaultDateFormat](DefaultDateFormat.md)) is used.

## Parameters

### date

`string`

The date string to parse (e.g., `"2024-01-15"`).

### format?

`string` = `FormatDateStr`

A [date-fns format string](https://date-fns.org/docs/format).
                Defaults to the value from [DefaultDateFormat](DefaultDateFormat.md).

## Returns

`Date`

The parsed `Date` object. If parsing fails, returns an **Invalid Date**.

## Remarks

This function parses the date string in **local timezone** (determined by the
runtime environment). Use `parseISO` from date-fns directly if UTC parsing is
needed.

## Example

```ts
// Parse with custom format
textToDate('2024-01-15', 'yyyy-MM-dd')
// => Date (Jan 15, 2024, midnight local time)

// Parse with the global default format
textToDate('January 15, 2024 at 6:30:45 PM GMT+08')
// => Date
```
