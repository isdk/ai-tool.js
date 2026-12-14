[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / defaultTemplateFormat

# ~~Variable: defaultTemplateFormat~~

> `const` **defaultTemplateFormat**: `"default"` = `"default"`

Defined in: @isdk/ai-tools/packages/template-engines/dist/index.d.ts:118

Pass-through re-export (with renamed aliases) of the template engine API provided by
`@isdk/template-engines`. `PromptTemplate` is `StringTemplate`, `EnvPromptTemplate` is
`EnvStringTemplate`, and `FStringPromptTemplate`/`GolangPromptTemplate` are
`FStringTemplate`/`GolangStringTemplate`.

## Deprecated

Import directly from `@isdk/template-engines` instead:
```ts
import { StringTemplate, EnvStringTemplate, expandEnv } from '@isdk/template-engines'
```
This re-export only exists for backward compatibility and may be removed in a future release.
