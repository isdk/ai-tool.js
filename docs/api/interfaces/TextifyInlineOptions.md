[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / TextifyInlineOptions

# Interface: TextifyInlineOptions

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/textify.ts:27](https://github.com/isdk/ai-tool.js/blob/7754b309213a892d475e36fe0477381bb0eb13c1/src/utils/textify.ts#L27)

行内化详细配置

## Properties

### mode?

> `optional` **mode?**: [`TextifyInlineStyleMode`](../type-aliases/TextifyInlineStyleMode.md)

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/textify.ts:29](https://github.com/isdk/ai-tool.js/blob/7754b309213a892d475e36fe0477381bb0eb13c1/src/utils/textify.ts#L29)

模式 (默认：'auto')

***

### spaceAfterSeparator?

> `optional` **spaceAfterSeparator?**: `boolean`

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/textify.ts:33](https://github.com/isdk/ai-tool.js/blob/7754b309213a892d475e36fe0477381bb0eb13c1/src/utils/textify.ts#L33)

逗号和冒号后是否保留空格 (默认：true)

***

### spaceInBraces?

> `optional` **spaceInBraces?**: `boolean`

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/textify.ts:35](https://github.com/isdk/ai-tool.js/blob/7754b309213a892d475e36fe0477381bb0eb13c1/src/utils/textify.ts#L35)

括号/大括号内侧是否保留空格 (默认：false)

***

### threshold?

> `optional` **threshold?**: `number`

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/textify.ts:31](https://github.com/isdk/ai-tool.js/blob/7754b309213a892d475e36fe0477381bb0eb13c1/src/utils/textify.ts#L31)

自动行内化的字符长度阈值 (默认：40)
