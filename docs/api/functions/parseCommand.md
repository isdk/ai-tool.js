[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / parseCommand

# Function: parseCommand()

> **parseCommand**(`commandStr`, `scope?`, `options?`): `Promise`\<[`CmdArgParsedCommand`](../interfaces/CmdArgParsedCommand.md) \| `undefined`\>

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/command-parser/api.ts:268](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/command-parser/api.ts#L268)

Parses a full command string including the command name and its parenthesized arguments.

## Parameters

### commandStr

`string`

The command string, e.g., 'myCmd(arg1, k=v, !flag)'

### scope?

`Record`\<`string`, `any`\>

Evaluation scope.

### options?

[`CmdArgParserOptions`](../interfaces/CmdArgParserOptions.md)

CmdArgParser configuration options.

## Returns

`Promise`\<[`CmdArgParsedCommand`](../interfaces/CmdArgParsedCommand.md) \| `undefined`\>

An object containing the command name, parsed args, and optional flags.

## Example

```ts
await parseCommand("sum(1, 2)") // returns {command: "sum", args: [1, 2]}
// flagPrefix must be set; without it `!caseSensitive` stays a positional argument
await parseCommand("search(query='abc', !caseSensitive)", {}, { flagPrefix: '!' }) // returns {command: "search", args: {query: 'abc'}, flags: {caseSensitive: true}}
```
