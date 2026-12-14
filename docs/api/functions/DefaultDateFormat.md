[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / DefaultDateFormat

# Function: DefaultDateFormat()

> **DefaultDateFormat**(`format?`): `string`

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/to-datetime.ts:64](https://github.com/isdk/ai-tool.js/blob/7754b309213a892d475e36fe0477381bb0eb13c1/src/utils/to-datetime.ts#L64)

Gets or sets the global default date format string.

When called without arguments (or with an empty/falsy value),
returns the current default format without changing it.
When called with a non-empty format string, updates the global default
and returns the new value.

## Parameters

### format?

`string`

Optional. A [date-fns format string](https://date-fns.org/docs/format)
                to set as the new global default. If falsy, the current default is unchanged.

## Returns

`string`

The current (or newly set) default format string.

## Example

```ts
// Get the default format
DefaultDateFormat()
// => "MMMM d, y 'at' h:m:s b 'GMT'x"

// Change the default format
DefaultDateFormat("yyyy-MM-dd")
// => "yyyy-MM-dd"
```
