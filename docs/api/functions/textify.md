[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / textify

# Function: textify()

> **textify**(`data`, `options?`): `string`

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/textify.ts:465](https://github.com/isdk/ai-tool.js/blob/7754b309213a892d475e36fe0477381bb0eb13c1/src/utils/textify.ts#L465)

将任意数据转换为易读的类 YAML 文本

## Parameters

### data

`any`

要转换的数据

### options?

[`TextifyOptions`](../interfaces/TextifyOptions.md)

配置选项

## Returns

`string`

格式化后的文本字符串

## Example

```ts
const text = textify([{ name: 'Alice', age: 20 }, { name: 'Bob' }]);
// 输出:
// - name: Alice
//   age: 20
// - name: Bob
```
