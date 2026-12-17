[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / isStringTemplateFormatable

# ~~Function: isStringTemplateFormatable()~~

> **isStringTemplateFormatable**(`val`): `boolean`

Defined in: @isdk/ai-tools/packages/template-engines/dist/index.d.ts:1113

Checks if a value is suitable for use in StringTemplate formatting.

Formatable values include:
- Primitives: string, number, boolean, bigint, symbol, null, undefined
- Functions (used for dynamic data)
- Arrays
- Plain Objects (prototype is Object.prototype or null)
- StringTemplateFinalValue instances
- StringTemplateFinalString instances (previous rendering results)
- Built-in wrapper objects: String, Number, Boolean, Date, RegExp

Non-formatable values include:
- Error instances
- Other custom class instances (unless they are StringTemplateFinalValue)
- Map, Set, Promise (not directly supported by current template engines)

## Parameters

### val

`any`

The value to check.

## Returns

`boolean`

True if the value is formatable; otherwise, false.
