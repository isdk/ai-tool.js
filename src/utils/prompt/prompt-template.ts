import {
  StringTemplate as PromptTemplate,
  EnvStringTemplate as EnvPromptTemplate, FStringTemplate as FStringPromptTemplate, GolangStringTemplate as GolangPromptTemplate,
  expandEnv, expandObjEnv, defaultTemplateFormat, getEnvVairables,
  createHfValueFunc,
  StringTemplateFinalValue,
  isStringTemplateFormatable,
  pickStringTemplateData,
  // HFTemplate,
} from '@isdk/template-engines'

/**
 * Pass-through re-export (with renamed aliases) of the template engine API provided by
 * `@isdk/template-engines`. `PromptTemplate` is `StringTemplate`, `EnvPromptTemplate` is
 * `EnvStringTemplate`, and `FStringPromptTemplate`/`GolangPromptTemplate` are
 * `FStringTemplate`/`GolangStringTemplate`.
 *
 * @deprecated Import directly from `@isdk/template-engines` instead:
 * ```ts
 * import { StringTemplate, EnvStringTemplate, expandEnv } from '@isdk/template-engines'
 * ```
 * This re-export only exists for backward compatibility and may be removed in a future release.
 */
export {
  PromptTemplate,
  EnvPromptTemplate, FStringPromptTemplate, GolangPromptTemplate,
  expandEnv, expandObjEnv, defaultTemplateFormat, getEnvVairables,
  createHfValueFunc,
  StringTemplateFinalValue,
  isStringTemplateFormatable,
  pickStringTemplateData,
}
/**
 * Pass-through re-export of `StringTemplateOptions` provided by `@isdk/template-engines`.
 *
 * @deprecated Import the type directly from `@isdk/template-engines` instead:
 * ```ts
 * import type { StringTemplateOptions } from '@isdk/template-engines'
 * ```
 */
export type {StringTemplateOptions as PromptTemplateOptions} from '@isdk/template-engines'

/*
HFTemplate.global.set('content_textify', (v: any) => {
  if (v == null) return '';
  if (typeof v === 'string') return v;
  if (Array.isArray(v)) {
    // 取所有 type='text' 的片段拼接，兼容多段文本
    return v .filter(p => p && typeof p === 'object' && p.type === 'text' && typeof p.text === 'string') .map(p => p.text) .join('');
  }
  if (typeof v === 'object') {
    if (typeof (v as any).text === 'string') return (v as any).text;
    if (typeof (v as any).content === 'string') return (v as any).content;
  }
  return '';
})
*/
