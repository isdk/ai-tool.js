[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / parseObjectArguments

# Function: parseObjectArguments()

> **parseObjectArguments**(`argsStr`, `scope?`, `options?`): `Promise`\<`any`\>

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/command-parser/api.ts:29](https://github.com/isdk/ai-tool.js/blob/7754b309213a892d475e36fe0477381bb0eb13c1/src/utils/command-parser/api.ts#L29)

Parses an object-style argument string into a structured result.
Supports positional args, named args, JS expressions, and custom processors.

## Parameters

### argsStr

`string`

The argument string to parse.

### scope?

`Record`\<`string`, `any`\>

Optional evaluation scope for resolving variables.

### options?

[`CmdArgParserOptions`](../interfaces/CmdArgParserOptions.md)

CmdArgParser configuration options.

## Returns

`Promise`\<`any`\>

The parsed and simplified result.

## Example

```ts
// 1. Simple positional
await parseObjectArguments("123") // returns 123

// 2. Multiple positional
await parseObjectArguments("1, 2, 3") // returns [1, 2, 3]

// 3. Named arguments
await parseObjectArguments("name='John', age=25") // returns {name: 'John', age: 25}

// 4. Mixed (idAsName is enabled by default, but only identifiers that resolve in scope are auto-named)
await parseObjectArguments("John, age=25", { John: 'Doe' }) // returns {0: 'Doe', John: 'Doe', age: 25}
```
