# Command CmdArgParser (命令参数解析器)

`command-CmdArgParser` 是一个功能强大的结构化参数解析工具，旨在将类命令字符串（如 `cmd(arg1, k=v, |a|b)`）解析为可直接使用的 JS 对象、数组或单值。它支持标准 JS 语法约定，并通过“处理器（Processor）协议”提供高度的语法扩展能力。

---

## 快速开始 (Quick Start)

解析器提供两个核心入口函数：`parseCommand` (解析完整命令) 和 `parseObjectArguments` (仅解析参数部分)。

### 1. 基础解析 (Level 1)

最简单的用法是解析位置参数或基础类型。

```typescript
import { parseObjectArguments } from '@isdk/ai-tool'

// 解析位置参数 -> 返回数组 (自动应用纯位置数组化)
const res1 = await parseObjectArguments('123, "hello", true')
// [123, "hello", true]

// 解析单值 -> 直接返回值 (自动应用单值化)
const res2 = await parseObjectArguments('"only-one"')
// "only-one"
```

### 2. 命名参数与自动收敛 (Level 2)

支持 `key=value` 语法。

```typescript
// 命名参数 -> 返回对象
const res3 = await parseObjectArguments('name="John", age=30')
// { name: "John", age: 30 }

// 等值对收敛：如果位置参数 0 与某个命名参数的值完全一致
// 场景：id 是位置参数，通过 idAsName 自动映射到了 namedArgs.id
const res4 = await parseObjectArguments('id', { id: 101 })
// 101 (内部形态为 {0: 101, id: 101}，被自动简化)
```

### 3. 使用作用域注入 (Level 3)

可以传入 `scope` 对象，使解析器能够识别变量。

```typescript
const scope = { user: { id: 1, name: 'Bob' }, flag: true }
const res5 = await parseObjectArguments('user.id, enabled=flag', scope)
// { 0: 1, "user.id": 1, enabled: true }
```

> 因为 `idAsName` 默认为 `true`，解析成功的位置参数同时会以自身路径名注册，所以 `0` 与 `"user.id"` 都存在。传入 `{ idAsName: false }` 才会得到 `{ 0: 1, enabled: true }`。

### 4. 完整命令解析 (Level 4)

解析形如 `cmd(args)` 的字符串，返回 `CmdArgParsedCommand` 对象。

```typescript
import { parseCommand, CmdArgParsedCommand } from '@isdk/ai-tool'

const result: CmdArgParsedCommand = await parseCommand(
  'search(query="sky", limit=10)'
)
const { command, args } = result
// command: "search"
// args: { query: "sky", limit: 10 }
```

### 5. 特殊参数 (Flags) (Level 5)

支持通过前缀（如 `!` 或 `#`）定义特殊参数，这些参数会与普通参数隔离。

```typescript
const options = { flagPrefix: '!' }
const { args, flags } = await parseCommand(
  'search(query="sky", !fast, !cache=true)',
  {},
  options
)
// args: { query: "sky" }
// flags: { fast: true, cache: true } (包装后的对象，带 CMD_ARG_FLAG_SYMBOL 元数据)
```

---

## 结果形态与简化 (Simplification)

解析器的输出形态非常灵活，会根据参数的数量和命名情况自动“坍缩”为最直观的形式。

### 核心简化策略

默认情况下，解析器遵循以下三种策略（按顺序）：

1. **等值对单值化 (Identical Pair Singularization)**：当结果中仅有两个条目（位置 0 和一个命名 Key）且值完全相等时，直接返回该值。
   - 例如：`age=25` -> `25`
2. **单值化 (Single Value)**：当只有一个位置参数且没有命名参数时，直接返回该值。
   - 例如：`"hello"` -> `"hello"`
3. **纯位置数组化 (Pure Positional)**：当没有任何命名参数且有多个位置参数时，返回纯数组。
   - 例如：`1, 2, 3` -> `[1, 2, 3]`

### 精细化控制

你可以通过 `simplify` 选项来调整这些行为：

```typescript
const options = {
  simplify: {
    singleValue: false, // 禁用单值化，始终返回数组 [ "val" ]
    identicalPairSingular: false, // 禁用等值对简化，返回 { 0: 1, id: 1 }
    mode: 'array', // 强制约束输出形态
  },
}
```

#### `mode` 形态强制约束

- `'auto'`: 默认的智能简化逻辑。
- `'array'`: 始终返回位置参数数组。**命名参数和特殊参数将分别作为该数组的 `.namedArgs` 和 `.flags` 非枚举属性附带。**
- `'object'`: 始终返回一个合并后的对象（包含数字索引键、字符串键和隐藏的 `flags`）。
- `'map'`: 始终返回原始结构 `CmdArgMapResult` (包含 `{ args, namedArgs, flags? }`)。

---

## 工具函数 (Utilities)

### `ObjectArgsToArgsInfo`

规范化工具，将任何简化后的结果（单值、数组等）还原为标准的 `CmdArgArgsInfo` (即 `{ args, namedArgs }`) 结构。这对于下游函数统一处理参数非常有用。

```typescript
import { ObjectArgsToArgsInfo } from '@isdk/ai-tool'

const info = ObjectArgsToArgsInfo(101)
// { args: [101] }

const info2 = ObjectArgsToArgsInfo({ name: 'John' })
// { args: [], namedArgs: { name: 'John' } }
```

---

## 核心语法与规则

### 1. 类型支持

- **字面量**：支持 `"`, `'`, 或 `` ` `` 包裹的字符串（支持转义）、数字、布尔值、`null`, `undefined`。
- **JS 表达式**：支持基础运算和简单语法，如 `1 + 2`, `(a, b) => a + b`。
- **变量/路径**：不带引号的文本视为变量，解析器会从 `scope` 中查找。支持 **Unicode (如中文)** 和 `$` 作为标识符。

### 2. 变量保护与错误控制

不带引号的文本求值失败时，默认回退方式取决于其形式：

- **非法标识符 / 残缺表达式**：原样保留**原始文本**（如 `John Smith` -> `"John Smith"`、`!notAFlag`、`12abc`、`1 +` -> `"1 +"`）。
- **合法标识符 / 路径**：解析为 **`undefined`**（如 `noSuchValue`、`user.name`）。

相关选项：

- **`preserveUnresolvedName`**：当合法标识符/路径在 `scope` 中找不到时，也原样返回其**名称字符串**（如 `noSuchValue` -> `"noSuchValue"`，而非 `undefined`）。对“存在于 `scope` 中但值为 `undefined`”的变量无效，且会被 `raiseReferenceError`/`raiseError` 覆盖。
- **`raiseError`**：任何求值失败（`SyntaxError`、`TypeError`、`ReferenceError`）都抛出异常，不再回退。
- **`raiseReferenceError`**：专门控制变量未定义时是否抛出异常，默认遵循 `raiseError`。与 `raiseError: true` 配合并设为 `false`，可只吞掉 ReferenceError。

---

## 高级：处理器 (Processor) 协议

处理器允许你在解析过程中拦截原始文本并按业务逻辑进行转换。

### 内置 AI 处理器 (`AIArgProcessor`)

提供了一些专为 AI 场景设计的增强语法，但**处理器默认不启用**，必须通过 `argProcessor` 选项显式传入：

```typescript
import { parseObjectArguments, AIArgProcessor } from '@isdk/ai-tool'

// 模板插值：变量来自 scope（或 options.templateData）
await parseObjectArguments(
  'msg="Hello {{name}}"',
  { name: 'Bob' },
  { argProcessor: AIArgProcessor }
)
// { msg: "Hello Bob" }

// 管道选择器：以 `choice` 为名注册，且不占用位置索引
await parseObjectArguments('|apple|pear:2', undefined, {
  argProcessor: AIArgProcessor,
})
// { choice: { items: ['apple', 'pear'], maxPick: 2 } }
```

不传 `argProcessor` 时，这些写法只是普通文本，会原样返回（`"|apple|pear:2"`、`{ msg: "Hello {{name}}" }`）。

### 自定义处理器

通过实现 `ArgProcessor` 函数，你可以定义自己的参数转换逻辑，甚至返回一个带有 `CMD_ARG_PROCESSOR_RESULT` Symbol 的对象来控制参数的分发策略。

---

## 配置参考 (CmdArgParserOptions)

| 选项                             | 类型                               | 默认值       | 说明                                                                                                                                           |
| :------------------------------- | :--------------------------------- | :----------- | :--------------------------------------------------------------------------------------------------------------------------------------------- |
| `simplify`                       | `boolean \| CmdArgSimplifyOptions` | `true`       | 是否开启结果简化。设为 `false` 则返回包含数字索引和命名参数的合并对象。传入部分 `CmdArgSimplifyOptions` 时会与默认值合并，只需写想改的那几项。 |
| `idAsName`                       | `boolean`                          | `true`       | 位置参数若是合法标识符，是否自动映射为同名命名参数。                                                                                           |
| `excludeAutoNamedFromPositional` | `boolean`                          | `false`      | **自动映射排除**：若为 `true`，由 `idAsName` 产生的重复位置索引将从最终合并对象中剔除。                                                        |
| `namedExcludePositional`         | `boolean`                          | `true`       | **显式命名排除**：显式 `k=v` 参数是否不占用位置索引 `args` 数组。                                                                              |
| `delimiter`                      | `string`                           | `','`        | 参数分隔符。例如设为 `;` 则支持 `arg1; arg2`。                                                                                                 |
| `assigner`                       | `string`                           | `'='`        | 名称与取值的分隔符，例如 `k=v`。                                                                                                               |
| `flagPrefix`                     | `string \| string[]`               | _未设置_     | 标记开关参数的符号，例如 `'!'`。不设置时 `!name` 会被当作普通参数。                                                                            |
| `argProcessor`                   | `ArgProcessor`                     | _未设置_     | 拦截每个原始参数的钩子，例如 `AIArgProcessor`。                                                                                                |
| `templateFormat`                 | `string`                           | _未设置_     | `TemplateArgProcessor` / `PromptTemplate` 使用的模板语法。                                                                                     |
| `templateData`                   | `Record<string, any>`              | _未设置_     | 模板插值的额外变量，与 `scope` 合并。                                                                                                          |
| `preserveUnresolvedName`         | `boolean`                          | `false`      | 无法解析的标识符返回其原始名称，而不是 `undefined`。                                                                                           |
| `skipExpression`                 | `boolean`                          | `false`      | 跳过 JS 求值，保留原始参数文本（例如 `1+2` -> `"1+2"`）。                                                                                      |
| `raiseError`                     | `boolean`                          | `false`      | 任何求值失败都抛出异常，而不是回退。                                                                                                           |
| `raiseReferenceError`            | `boolean`                          | `raiseError` | 仅对未定义变量抛出异常。                                                                                                                       |
| `assigner`                       | `string`                           | `'='`        | 命名参数赋值符。例如设为 `:` 则支持 `key:value`。                                                                                              |
| `flagPrefix`                     | `string \| string[]`               | -            | 特殊参数（Flags）前缀。例如 `!` 支持 `!debug`。                                                                                                |
| `scope`                          | `Record`                           | `{}`         | 变量评估的作用域，用于解析不带引号的文本。                                                                                                     |
| `argProcessor`                   | `Function`                         | -            | 自定义参数处理器，支持异步转换和协议扩展。                                                                                                     |
| `preserveUnresolvedName`         | `boolean`                          | `false`      | 标识符/路径在 `scope` 中找不到时，是否原样返回其名称（而非 `undefined`）。                                                                     |
| `skipExpression`                 | `boolean`                          | `false`      | 是否禁用 JS 表达式（如算术运算、函数调用）的评估。                                                                                             |
| `raiseError`                     | `boolean`                          | `false`      | 遇到语法或评估错误时是否抛出异常（而非回退为原始文本）。                                                                                       |
| `raiseReferenceError`            | `boolean`                          | -            | 变量未定义时是否抛出异常，默认遵循 `raiseError`，优先级高于 `preserveUnresolvedName`。                                                         |
