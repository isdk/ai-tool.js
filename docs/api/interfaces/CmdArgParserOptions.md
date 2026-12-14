[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / CmdArgParserOptions

# Interface: CmdArgParserOptions

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/command-parser/types.ts:188](https://github.com/isdk/ai-tool.js/blob/7754b309213a892d475e36fe0477381bb0eb13c1/src/utils/command-parser/types.ts#L188)

Configuration options for the CmdArgParser and main API functions.

## Properties

### argProcessor?

> `optional` **argProcessor?**: [`ArgProcessor`](../type-aliases/ArgProcessor.md)

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/command-parser/types.ts:207](https://github.com/isdk/ai-tool.js/blob/7754b309213a892d475e36fe0477381bb0eb13c1/src/utils/command-parser/types.ts#L207)

Custom logic to process each argument before standard evaluation

***

### assigner?

> `optional` **assigner?**: `string`

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/command-parser/types.ts:200](https://github.com/isdk/ai-tool.js/blob/7754b309213a892d475e36fe0477381bb0eb13c1/src/utils/command-parser/types.ts#L200)

Character used for name-value assignment.

#### Example

```ts
assigner: ':' -> "key:value"
```

#### Default

```ts
'='
```

***

### delimiter?

> `optional` **delimiter?**: `string`

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/command-parser/types.ts:194](https://github.com/isdk/ai-tool.js/blob/7754b309213a892d475e36fe0477381bb0eb13c1/src/utils/command-parser/types.ts#L194)

Character used to separate arguments.

#### Example

```ts
delimiter: ';' -> "arg1; arg2"
```

#### Default

```ts
','
```

***

### excludeAutoNamedFromPositional?

> `optional` **excludeAutoNamedFromPositional?**: `boolean`

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/command-parser/types.ts:219](https://github.com/isdk/ai-tool.js/blob/7754b309213a892d475e36fe0477381bb0eb13c1/src/utils/command-parser/types.ts#L219)

If true, the positional index of an argument that has been automatically
mapped as a named argument (via `idAsName`) will be excluded from the
merged result object.

#### Example

```ts
parse("John") -> {John: "John"} (instead of {0: "John", John: "John"})
```

***

### flagPrefix?

> `optional` **flagPrefix?**: `string` \| `string`[]

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/command-parser/types.ts:205](https://github.com/isdk/ai-tool.js/blob/7754b309213a892d475e36fe0477381bb0eb13c1/src/utils/command-parser/types.ts#L205)

Prefix(es) for special parameters (Flags).

#### Example

```ts
flagPrefix: '!' -> "!debug, !verbose=false"
```

***

### idAsName?

> `optional` **idAsName?**: `boolean`

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/command-parser/types.ts:243](https://github.com/isdk/ai-tool.js/blob/7754b309213a892d475e36fe0477381bb0eb13c1/src/utils/command-parser/types.ts#L243)

If true, a positional argument that is a valid identifier (e.g., "John")
is automatically mapped as a named argument (e.g., {John: "John"}).

#### Default

```ts
true
```

***

### isInternal?

> `optional` **isInternal?**: `boolean`

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/command-parser/types.ts:259](https://github.com/isdk/ai-tool.js/blob/7754b309213a892d475e36fe0477381bb0eb13c1/src/utils/command-parser/types.ts#L259)

**`Internal`**

Used to prevent infinite recursion in internal calls

***

### namedExcludePositional?

> `optional` **namedExcludePositional?**: `boolean`

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/command-parser/types.ts:237](https://github.com/isdk/ai-tool.js/blob/7754b309213a892d475e36fe0477381bb0eb13c1/src/utils/command-parser/types.ts#L237)

If true, explicitly named arguments (e.g., `k=v`) do not occupy a slot
in the positional `args` array.

#### Default

```ts
true
```

***

### preserveUnresolvedName?

> `optional` **preserveUnresolvedName?**: `boolean`

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/command-parser/types.ts:231](https://github.com/isdk/ai-tool.js/blob/7754b309213a892d475e36fe0477381bb0eb13c1/src/utils/command-parser/types.ts#L231)

If true, an unresolved identifier or path (e.g. `noSuchValue`, `user.name`) is
returned as its raw name string instead of `undefined`.

Note: invalid identifiers and broken expressions already fall back to their raw
text by default, so this option only affects valid identifiers/paths. It has no
effect on a scope variable that exists but holds `undefined`, and it is
overridden by `raiseReferenceError` / `raiseError`.

#### Example

```ts
parse("noSuchValue", {}, { preserveUnresolvedName: true }) -> "noSuchValue"
```

***

### raiseError?

> `optional` **raiseError?**: `boolean`

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/command-parser/types.ts:249](https://github.com/isdk/ai-tool.js/blob/7754b309213a892d475e36fe0477381bb0eb13c1/src/utils/command-parser/types.ts#L249)

If true, any parsing or evaluation error (SyntaxError, TypeError, ReferenceError) will be thrown instead of falling back to raw text

***

### raiseReferenceError?

> `optional` **raiseReferenceError?**: `boolean`

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/command-parser/types.ts:255](https://github.com/isdk/ai-tool.js/blob/7754b309213a892d475e36fe0477381bb0eb13c1/src/utils/command-parser/types.ts#L255)

If true, ReferenceErrors (missing variables) will be thrown. Defaults to `raiseError`.
Takes precedence over `preserveUnresolvedName`; set it to `false` together with
`raiseError: true` to swallow only ReferenceErrors.

***

### scope?

> `optional` **scope?**: `Record`\<`string`, `any`\>

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/command-parser/types.ts:257](https://github.com/isdk/ai-tool.js/blob/7754b309213a892d475e36fe0477381bb0eb13c1/src/utils/command-parser/types.ts#L257)

An object containing variables accessible to expressions in the input string

***

### simplify?

> `optional` **simplify?**: `boolean` \| [`CmdArgSimplifyOptions`](CmdArgSimplifyOptions.md)

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/command-parser/types.ts:247](https://github.com/isdk/ai-tool.js/blob/7754b309213a892d475e36fe0477381bb0eb13c1/src/utils/command-parser/types.ts#L247)

Control the simplification of the final result. Set to `false` to disable (returns a merged object).

***

### skipExpression?

> `optional` **skipExpression?**: `boolean`

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/command-parser/types.ts:245](https://github.com/isdk/ai-tool.js/blob/7754b309213a892d475e36fe0477381bb0eb13c1/src/utils/command-parser/types.ts#L245)

If true, JS expressions (like arithmetic or function calls) are not evaluated

***

### templateData?

> `optional` **templateData?**: `Record`\<`string`, `any`\>

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/command-parser/types.ts:211](https://github.com/isdk/ai-tool.js/blob/7754b309213a892d475e36fe0477381bb0eb13c1/src/utils/command-parser/types.ts#L211)

Additional data for template variable substitution

***

### templateFormat?

> `optional` **templateFormat?**: `string`

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/command-parser/types.ts:209](https://github.com/isdk/ai-tool.js/blob/7754b309213a892d475e36fe0477381bb0eb13c1/src/utils/command-parser/types.ts#L209)

Format used by TemplateArgProcessor (e.g., 'mustache')
