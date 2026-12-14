[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / PromptTemplateOptions

# ~~Interface: PromptTemplateOptions~~

Defined in: @isdk/ai-tools/packages/template-engines/dist/index.d.ts:119

Pass-through re-export of `StringTemplateOptions` provided by `@isdk/template-engines`.

## Deprecated

Import the type directly from `@isdk/template-engines` instead:
```ts
import type { StringTemplateOptions } from '@isdk/template-engines'
```

## Extended by

- [`FewShotPromptTemplateOptions`](FewShotPromptTemplateOptions.md)

## Indexable

> \[`name`: `string`\]: `any`

## Properties

### ~~compiledTemplate?~~

> `optional` **compiledTemplate?**: `any`

Defined in: @isdk/ai-tools/packages/template-engines/dist/index.d.ts:129

Pre-compiled template object to speed up formatting.

***

### ~~data?~~

> `optional` **data?**: `Record`\<`string`, `any`\>

Defined in: @isdk/ai-tools/packages/template-engines/dist/index.d.ts:123

The data object used for template interpolation.

***

### ~~expandValue?~~

> `optional` **expandValue?**: `boolean`

Defined in: @isdk/ai-tools/packages/template-engines/dist/index.d.ts:151

Whether to expand the value as a template if it is a string and matches the template format.
This enables recursive rendering where a variable's value can itself be a template.
Defaults to true.

#### Example

```typescript
const data = { name: "World", msg: "Hello, {{name}}!" };
await StringTemplate.format({ template: "{{msg}}", data }); // "Hello, World!"
await StringTemplate.format({ template: "{{msg}}", data, expandValue: false }); // "Hello, {{name}}!"
```

***

### ~~ignoreInitialize?~~

> `optional` **ignoreInitialize?**: `boolean`

Defined in: @isdk/ai-tools/packages/template-engines/dist/index.d.ts:131

If true, skips the initialization phase.

***

### ~~index?~~

> `optional` **index?**: `number`

Defined in: @isdk/ai-tools/packages/template-engines/dist/index.d.ts:133

Starting index for template segment matching.

***

### ~~inputVariables?~~

> `optional` **inputVariables?**: `string`[]

Defined in: @isdk/ai-tools/packages/template-engines/dist/index.d.ts:127

The list of input variables expected by the template.

***

### ~~raw?~~

> `optional` **raw?**: `boolean`

Defined in: @isdk/ai-tools/packages/template-engines/dist/index.d.ts:138

If true, returns the raw value (Object, Array, Boolean, etc.) instead of a string
if the template is a pure placeholder (e.g., "{{user}}").

***

### ~~tagFinalString?~~

> `optional` **tagFinalString?**: `boolean`

Defined in: @isdk/ai-tools/packages/template-engines/dist/index.d.ts:161

Whether the rendering result should be tagged as a `StringTemplateFinalString`
when it still contains template literals. Defaults to true.

Set it to false to opt out of the automatic output tagging and always get a
plain string back (the pre-tagging behavior). Note that this only disables
*tagging*: protected values (`StringTemplateFinalValue` /
`StringTemplateFinalString`) are still never expanded when used as data.

***

### ~~template?~~

> `optional` **template?**: `string`

Defined in: @isdk/ai-tools/packages/template-engines/dist/index.d.ts:121

The template string to be formatted.

***

### ~~templateFormat?~~

> `optional` **templateFormat?**: `string`

Defined in: @isdk/ai-tools/packages/template-engines/dist/index.d.ts:125

The format of the template (e.g., 'hf', 'golang', 'fstring', 'env'). Defaults to 'default'.
