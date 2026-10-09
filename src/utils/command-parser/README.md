# Command CmdArgParser

`command-CmdArgParser` is a powerful structured argument parsing tool designed to parse command-like strings (e.g., `cmd(arg1, k=v, |a|b)`) into directly usable JS objects, arrays, or single values. It supports standard JS syntax conventions and provides high extensibility through the "Processor protocol."

---

## Quick Start

The CmdArgParser provides two core entry functions: `parseCommand` (for full commands) and `parseObjectArguments` (for argument strings only).

### 1. Basic Parsing (Level 1)

Parse positional arguments or primitive types.

```typescript
import { parseObjectArguments } from '@isdk/ai-tool'

// Positional args -> Returns an array (Pure Positional simplification)
const res1 = await parseObjectArguments('123, "hello", true')
// [123, "hello", true]

// Single value -> Returns the value directly (Single Value simplification)
const res2 = await parseObjectArguments('"only-one"')
// "only-one"
```

### 2. Named Arguments & Auto-convergence (Level 2)

Supports `key=value` syntax.

```typescript
// Named args -> Returns an object
const res3 = await parseObjectArguments('name="John", age=30')
// { name: "John", age: 30 }

// Identical Pair convergence: If positional arg 0 matches a named arg
// Scene: 'id' is a positional arg, automatically mapped to namedArgs.id via idAsName
const res4 = await parseObjectArguments('id', { id: 101 })
// 101 (Internal form: {0: 101, id: 101}, simplified to 101)
```

### 3. Using Scopes (Level 3)

Pass a `scope` object to let the CmdArgParser recognize variables.

```typescript
const scope = { user: { id: 1, name: 'Bob' }, flag: true }
const res5 = await parseObjectArguments('user.id, enabled=flag', scope)
// { 0: 1, "user.id": 1, enabled: true }
```

> Because `idAsName` defaults to `true`, a resolved positional path is also registered under its own name, hence both `0` and `"user.id"`. Pass `{ idAsName: false }` to get `{ 0: 1, enabled: true }`.

### 4. Full Command Parsing (Level 4)

Parses strings like `cmd(args)` and returns a `CmdArgParsedCommand` object.

```typescript
import { parseCommand, CmdArgParsedCommand } from '@isdk/ai-tool'

const result: CmdArgParsedCommand = await parseCommand(
  'search(query="sky", limit=10)'
)
const { command, args } = result
// command: "search"
// args: { query: "sky", limit: 10 }
```

### 5. Special Parameters (Flags) (Level 5)

Support for defining special parameters with prefixes (e.g., `!` or `#`), isolated from normal arguments.

```typescript
const options = { flagPrefix: '!' }
const { args, flags } = await parseCommand(
  'search(query="sky", !fast, !cache=true)',
  {},
  options
)
// args: { query: "sky" }
// flags: { fast: true, cache: true } (Boxed primitives with CMD_ARG_FLAG_SYMBOL metadata)
```

---

## Result Shapes & Simplification

The output shape is flexible and automatically "collapses" into the most intuitive form.

### Core Simplification Strategies

By default, the CmdArgParser follows these strategies in order:

1. **Identical Pair Singularization**: If there are only two entries (positional 0 and a named Key) and their values are strictly equal, it collapses them into a single value.
2. **Single Value**: If there is only one positional argument and no named arguments, it returns the value directly.
3. **Pure Positional**: If there are no named arguments and multiple positional arguments, it returns an array.

### Granular Control

You can adjust these behaviors via the `simplify` option:

```typescript
const options = {
  simplify: {
    singleValue: false, // Always return [ "val" ]
    identicalPairSingular: false, // Return { 0: 1, id: 1 }
    mode: 'array', // Constraint output mode
  },
}
```

#### `mode` Constraints

- `'auto'`: Default smart simplification logic.
- `'array'`: Always return a positional arguments array. **Named and flag arguments are attached as `.namedArgs` and `.flags` non-enumerable properties.**
- `'object'`: Always return a merged object (indexed + named + hidden flags).
- `'map'`: Always return the original `CmdArgMapResult` structure (containing `{ args, namedArgs, flags? }`).

---

## Utilities

### `ObjectArgsToArgsInfo`

A normalization utility that converts any simplified result (single value, array, etc.) back into a standard `CmdArgArgsInfo` (i.e., `{ args, namedArgs }`) structure.

```typescript
import { ObjectArgsToArgsInfo } from '@isdk/ai-tool'

const info = ObjectArgsToArgsInfo(101)
// { args: [101] }

const info2 = ObjectArgsToArgsInfo({ name: 'John' })
// { args: [], namedArgs: { name: 'John' } }
```

---

## Core Syntax & Rules

### 1. Type Support

- **Literals**: Strings (three quote types), numbers, booleans, `null`, `undefined`.
- **JS Expressions**: Basic math and simple logic supported (e.g., `1 + 2`).
- **Variables/Paths**: Unquoted text is treated as a variable, searched in `scope`. Supports **Unicode (e.g., Chinese)** and `$` as identifiers.

### 2. Variable Protection & Error Control

When an unquoted value cannot be evaluated, the default fallback depends on its form:

- **Invalid identifiers & broken expressions** keep their **raw text** (e.g. `John Smith` -> `"John Smith"`, `!notAFlag`, `12abc`, `1 +` -> `"1 +"`).
- **Valid identifiers & paths** resolve to **`undefined`** (e.g. `noSuchValue`, `user.name`).

Options:

- **`preserveUnresolvedName`**: Also return valid identifiers/paths as their raw name when they are not found in `scope` (e.g. `noSuchValue` -> `"noSuchValue"` instead of `undefined`). It does not apply to a scope variable that exists but holds `undefined`, and it is overridden by `raiseReferenceError`/`raiseError`.
- **`raiseError`**: Throw on any evaluation failure (`SyntaxError`, `TypeError`, `ReferenceError`) instead of falling back.
- **`raiseReferenceError`**: Specifically controls whether an undefined variable throws; defaults to `raiseError`. Combine it with `raiseError: true` and `raiseReferenceError: false` to swallow only ReferenceErrors.

---

## Advanced: Processors

### Built-in `AIArgProcessor`

Processors are **not enabled by default** — pass one with the `argProcessor` option.

```typescript
import { parseObjectArguments, AIArgProcessor } from '@isdk/ai-tool'

// Template interpolation (scope, or options.templateData, supplies the variables)
await parseObjectArguments(
  'msg="Hello {{name}}"',
  { name: 'Bob' },
  { argProcessor: AIArgProcessor }
)
// { msg: "Hello Bob" }

// Pipe selector: registered under the name `choice`, excluded from positional slots
await parseObjectArguments('|apple|pear:2', undefined, {
  argProcessor: AIArgProcessor,
})
// { choice: { items: ['apple', 'pear'], maxPick: 2 } }
```

Without `argProcessor` both syntaxes are just plain text and come back verbatim (`"|apple|pear:2"`, `{ msg: "Hello {{name}}" }`).

---

## Configuration (CmdArgParserOptions)

| Option                           | Type                               | Default      | Description                                                                                                                                                                                       |
| :------------------------------- | :--------------------------------- | :----------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `simplify`                       | `boolean \| CmdArgSimplifyOptions` | `true`       | Enable result simplification. If `false`, returns a merged object with indices and names. A partial `CmdArgSimplifyOptions` is merged over the defaults, so you only set what you want to change. |
| `idAsName`                       | `boolean`                          | `true`       | Auto-map positional identifier to named argument.                                                                                                                                                 |
| `excludeAutoNamedFromPositional` | `boolean`                          | `false`      | **Auto-mapping Exclusion**: If `true`, exclude numeric indices from auto-mapped arguments.                                                                                                        |
| `namedExcludePositional`         | `boolean`                          | `true`       | **Explicit Name Exclusion**: If `true`, explicit `k=v` args don't occupy slots in `args` array.                                                                                                   |
| `delimiter`                      | `string`                           | `','`        | Argument separator. e.g., set to `;` for `arg1; arg2`.                                                                                                                                            |
| `assigner`                       | `string`                           | `'='`        | Separator between a name and its value, e.g. `k=v`.                                                                                                                                               |
| `flagPrefix`                     | `string \| string[]`               | _unset_      | Prefixes that mark flag arguments, e.g. `'!'`. Without it, `!name` is parsed as a normal argument.                                                                                                |
| `argProcessor`                   | `ArgProcessor`                     | _unset_      | Hook that can intercept each raw argument, e.g. `AIArgProcessor`.                                                                                                                                 |
| `templateFormat`                 | `string`                           | _unset_      | Template syntax used by `TemplateArgProcessor` / `PromptTemplate`.                                                                                                                                |
| `templateData`                   | `Record<string, any>`              | _unset_      | Extra variables for template interpolation, merged with `scope`.                                                                                                                                  |
| `preserveUnresolvedName`         | `boolean`                          | `false`      | Return unresolved identifiers as their raw name instead of `undefined`.                                                                                                                           |
| `skipExpression`                 | `boolean`                          | `false`      | Skip JS evaluation and keep the raw argument text (e.g. `1+2` -> `"1+2"`).                                                                                                                        |
| `raiseError`                     | `boolean`                          | `false`      | Throw on any evaluation failure instead of falling back.                                                                                                                                          |
| `raiseReferenceError`            | `boolean`                          | `raiseError` | Throw only on undefined variables.                                                                                                                                                                |
| `assigner`                       | `string`                           | `'='`        | Assignment operator. e.g., set to `:` for `key:value`.                                                                                                                                            |
| `flagPrefix`                     | `string \| string[]`               | -            | Special parameter prefixes (e.g., `!`, `#`).                                                                                                                                                      |
| `scope`                          | `Record`                           | `{}`         | Evaluation scope for resolving variables.                                                                                                                                                         |
| `argProcessor`                   | `Function`                         | -            | Custom logic to process each argument (supports async).                                                                                                                                           |
| `preserveUnresolvedName`         | `boolean`                          | `false`      | Return an unresolved identifier/path as its raw name instead of `undefined`.                                                                                                                      |
| `skipExpression`                 | `boolean`                          | `false`      | Disable JS expression evaluation (e.g., math, functions).                                                                                                                                         |
| `raiseError`                     | `boolean`                          | `false`      | Throw on syntax or evaluation errors instead of falling back to raw text.                                                                                                                         |
| `raiseReferenceError`            | `boolean`                          | -            | Throw on undefined variables; defaults to `raiseError` and takes precedence over `preserveUnresolvedName`.                                                                                        |
