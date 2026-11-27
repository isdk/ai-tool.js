import { HFTemplate, StringTemplate } from '@isdk/template-engines'
import { describe, expect, it } from 'vitest'

import { createHfValueFunc, PromptTemplate } from './prompt-template'

/**
 * `prompt-template.ts` 注释块里那份 `content_textify`，这里是 ai-tool 侧的真实用法：
 * 全局注册一个 JS 函数，模板里直接调用，函数收到的是**原生 JS 值**（不是运行时包装值）。
 */
function contentTextify(v: any): string {
  if (v == null) return ''
  if (typeof v === 'string') return v
  if (Array.isArray(v)) {
    return v
      .filter((p) => p && typeof p === 'object' && p.type === 'text' && typeof p.text === 'string')
      .map((p) => p.text)
      .join('')
  }
  if (typeof v === 'object') {
    if (typeof v.text === 'string') return v.text
    if (typeof v.content === 'string') return v.content
  }
  return ''
}

describe('jinja 引擎跨包冒烟（吃的是 @isdk/template-engines 的构建产物）', () => {
  it('HFTemplate.global.set 可重复注册 / 覆盖，不抛 Variable already declared', () => {
    expect(() => {
      HFTemplate.global.set('content_textify', contentTextify)
      HFTemplate.global.set('content_textify', contentTextify)
    }).not.toThrow()
    HFTemplate.global.clear()
  })

  it('模板里调用全局 JS 函数，参数是原生 JS 值', async () => {
    const seen: unknown[] = []
    HFTemplate.global.set('content_textify', (v: unknown) => {
      seen.push(v)
      return contentTextify(v)
    })
    try {
      const parts = [
        { type: 'text', text: 'T1' },
        { type: 'text', text: 'T2' },
      ]
      const out = await PromptTemplate.format({
        templateFormat: 'jinja',
        template: '{{ content_textify(message.content) }}',
        data: { message: { role: 'user', content: parts } },
      })
      expect(out).toBe('T1T2')
      // 关键断言：函数拿到的是普通对象数组，不是 RuntimeValue
      expect(seen[0]).toEqual(parts)
      expect(Array.isArray(seen[0])).toBe(true)
      expect((seen[0] as any[])[0]).toEqual({ type: 'text', text: 'T1' })
      expect('type' in (seen[0] as any[])[0] && 'value' in (seen[0] as any[])[0]).toBe(false)
    } finally {
      HFTemplate.global.clear()
    }
  })

  it('ChatML + add_generation_prompt：走 PromptTemplate 的 jinja 格式', async () => {
    const template =
      '{% for message in messages %}<|im_start|>{{ message.role }}\n' +
      '{{ content_textify(message.content) }}<|im_end|>\n{% endfor %}' +
      '{% if add_generation_prompt %}<|im_start|>assistant\n{% endif %}'
    HFTemplate.global.set('content_textify', contentTextify)
    try {
      const out = await PromptTemplate.format({
        templateFormat: 'jinja',
        template,
        data: {
          messages: [
            { role: 'system', content: 'sys' },
            { role: 'user', content: [{ type: 'text', text: 'hi' }] },
          ],
          add_generation_prompt: true,
        },
      })
      expect(out).toBe(
        '<|im_start|>system\nsys<|im_end|>\n' +
          '<|im_start|>user\nhi<|im_end|>\n' +
          '<|im_start|>assistant\n'
      )
    } finally {
      HFTemplate.global.clear()
    }
  })

  it('createHfValueFunc（ai-tool 的 re-export）仍能用原生 JS 值', async () => {
    const out = await StringTemplate.format({
      templateFormat: 'jinja',
      template: '{{ func(content) }}',
      data: {
        content: ['hello', 'world'],
        func: createHfValueFunc((content: unknown[]) => content.join(' ')),
      },
    })
    expect(out).toBe('hello world')
  })

  it('isTemplate：0.7.0 起 `{% generation %}` 也算模板，纯注释不算', () => {
    expect(
      PromptTemplate.isTemplate({
        templateFormat: 'jinja',
        template: '{% generation %}x{% endgeneration %}',
      })
    ).toBe(true)
    expect(
      PromptTemplate.isTemplate({
        templateFormat: 'jinja',
        template: '{# 只有注释 #}',
      })
    ).toBe(false)
  })
})
