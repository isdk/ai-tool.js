[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / dateToText

# Function: dateToText()

> **dateToText**(`date?`, `format?`): `string`

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/to-datetime.ts:182](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/to-datetime.ts#L182)

Formats a `Date` object into a string using a specified format.

If no date is provided, the current date and time is used.
If no format is provided, the current global default format
(see [DefaultDateFormat](DefaultDateFormat.md)) is used.

## Parameters

### date?

`Date`

Optional. The `Date` to format. Defaults to `new Date()` (current time).

### format?

`string` = `FormatDateStr`

A [date-fns format string](https://date-fns.org/docs/format).
                Defaults to the value from [DefaultDateFormat](DefaultDateFormat.md).

## Returns

`string`

The formatted date string.

## Remarks

This function formats the date in **local timezone** (determined by the
runtime environment). For UTC-based formatting, use `formatISO` from date-fns directly.

## Example

```ts
// Format a specific date
dateToText(new Date('2024-01-15'), 'yyyy-MM-dd')
// => "2024-01-15"

// Format with default format (uses current time if date omitted)
dateToText(undefined, 'yyyy-MM-dd HH:mm:ss')
// => "2024-01-15 10:30:45" (example)
```
