[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / pickStringTemplateData

# ~~Function: pickStringTemplateData()~~

> **pickStringTemplateData**(`val`, `options?`): `any`

Defined in: @isdk/ai-tools/packages/template-engines/dist/index.d.ts:1139

Recursively picks and cleans data to ensure all values are suitable for StringTemplate.

It deep-cleans:
- Arrays: filters or replaces invalid elements.
- Plain Objects: filters or replaces invalid properties.

It preserves:
- Primitives, Functions, StringTemplateFinalValue instances,
  StringTemplateFinalString instances, and built-in wrappers.

## Parameters

### val

`any`

The data to clean.

### options?

`PickStringTemplateDataOptions`

Options for handling invalid values.

## Returns

`any`

The cleaned data.
