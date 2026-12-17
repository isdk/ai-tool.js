[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / FewShotPromptTemplateOptions

# ~~Interface: FewShotPromptTemplateOptions\<T\>~~

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/prompt/few-shot-prompt-template.ts:10](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/prompt/few-shot-prompt-template.ts#L10)

Pass-through re-export of `StringTemplateOptions` provided by `@isdk/template-engines`.

## Deprecated

Import the type directly from `@isdk/template-engines` instead:
```ts
import type { StringTemplateOptions } from '@isdk/template-engines'
```

## Extends

- [`PromptTemplateOptions`](PromptTemplateOptions.md)

## Type Parameters

### T

`T` = `any`

## Indexable

> \[`name`: `string`\]: `any`

## Properties

### ~~compiledTemplate?~~

> `optional` **compiledTemplate?**: `any`

Defined in: @isdk/ai-tools/packages/template-engines/dist/index.d.ts:129

Pre-compiled template object to speed up formatting.

#### Inherited from

[`PromptTemplateOptions`](PromptTemplateOptions.md).[`compiledTemplate`](PromptTemplateOptions.md#compiledtemplate)

***

### ~~data?~~

> `optional` **data?**: `Record`\<`string`, `any`\>

Defined in: @isdk/ai-tools/packages/template-engines/dist/index.d.ts:123

The data object used for template interpolation.

#### Inherited from

[`PromptTemplateOptions`](PromptTemplateOptions.md).[`data`](PromptTemplateOptions.md#data)

***

### ~~examplePrompt~~

> **examplePrompt**: [`PromptTemplateOptions`](PromptTemplateOptions.md) \| [`PromptTemplate`](../classes/PromptTemplate.md)

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/prompt/few-shot-prompt-template.ts:19](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/prompt/few-shot-prompt-template.ts#L19)

An [PromptTemplate](../classes/PromptTemplate.md) used to format a single example.

***

### ~~examples~~

> **examples**: [`PromptExamples`](../type-aliases/PromptExamples.md)\<`T`\>

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/prompt/few-shot-prompt-template.ts:14](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/prompt/few-shot-prompt-template.ts#L14)

The few shot examples to use in the prompt.

***

### ~~exampleSeparator?~~

> `optional` **exampleSeparator?**: `string`

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/prompt/few-shot-prompt-template.ts:24](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/prompt/few-shot-prompt-template.ts#L24)

String separator used to join the prefix, the examples, and suffix.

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

#### Inherited from

[`PromptTemplateOptions`](PromptTemplateOptions.md).[`expandValue`](PromptTemplateOptions.md#expandvalue)

***

### ~~ignoreInitialize?~~

> `optional` **ignoreInitialize?**: `boolean`

Defined in: @isdk/ai-tools/packages/template-engines/dist/index.d.ts:131

If true, skips the initialization phase.

#### Inherited from

[`PromptTemplateOptions`](PromptTemplateOptions.md).[`ignoreInitialize`](PromptTemplateOptions.md#ignoreinitialize)

***

### ~~index?~~

> `optional` **index?**: `number`

Defined in: @isdk/ai-tools/packages/template-engines/dist/index.d.ts:133

Starting index for template segment matching.

#### Inherited from

[`PromptTemplateOptions`](PromptTemplateOptions.md).[`index`](PromptTemplateOptions.md#index)

***

### ~~inputVariables?~~

> `optional` **inputVariables?**: `string`[]

Defined in: @isdk/ai-tools/packages/template-engines/dist/index.d.ts:127

The list of input variables expected by the template.

#### Inherited from

[`PromptTemplateOptions`](PromptTemplateOptions.md).[`inputVariables`](PromptTemplateOptions.md#inputvariables)

***

### ~~prefix?~~

> `optional` **prefix?**: `string`

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/prompt/few-shot-prompt-template.ts:31](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/prompt/few-shot-prompt-template.ts#L31)

A prompt template string to put before the examples.

#### Default Value

`""`

***

### ~~raw?~~

> `optional` **raw?**: `boolean`

Defined in: @isdk/ai-tools/packages/template-engines/dist/index.d.ts:138

If true, returns the raw value (Object, Array, Boolean, etc.) instead of a string
if the template is a pure placeholder (e.g., "{{user}}").

#### Inherited from

[`PromptTemplateOptions`](PromptTemplateOptions.md).[`raw`](PromptTemplateOptions.md#raw)

***

### ~~suffix?~~

> `optional` **suffix?**: `string`

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/prompt/few-shot-prompt-template.ts:36](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/prompt/few-shot-prompt-template.ts#L36)

A prompt template string to put after the examples.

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

#### Inherited from

[`PromptTemplateOptions`](PromptTemplateOptions.md).[`tagFinalString`](PromptTemplateOptions.md#tagfinalstring)

***

### ~~template?~~

> `optional` **template?**: `string`

Defined in: @isdk/ai-tools/packages/template-engines/dist/index.d.ts:121

The template string to be formatted.

#### Inherited from

[`PromptTemplateOptions`](PromptTemplateOptions.md).[`template`](PromptTemplateOptions.md#template)

***

### ~~templateFormat?~~

> `optional` **templateFormat?**: `string`

Defined in: @isdk/ai-tools/packages/template-engines/dist/index.d.ts:125

The format of the template (e.g., 'hf', 'golang', 'fstring', 'env'). Defaults to 'default'.

#### Inherited from

[`PromptTemplateOptions`](PromptTemplateOptions.md).[`templateFormat`](PromptTemplateOptions.md#templateformat)
