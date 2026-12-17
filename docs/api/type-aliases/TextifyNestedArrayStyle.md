[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / TextifyNestedArrayStyle

# Type Alias: TextifyNestedArrayStyle

> **TextifyNestedArrayStyle** = `"stair"` \| `"inline"`

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/textify.ts:22](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/textify.ts#L22)

嵌套数组样式模式（数组的数组）
- 'stair': 阶梯式，内层数组另起一行 (默认，保持既有行为)
- 'inline': 内层数组的首个元素紧跟父级数组前缀，形如 `- - item`
