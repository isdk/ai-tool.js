[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / expandEnv

# ~~Function: expandEnv()~~

> **expandEnv**(`options`): `DotenvExpandOptions`

Defined in: @isdk/ai-tools/packages/template-engines/dist/index.d.ts:1034

Expand environment variables in the parsed object

## Parameters

### options

`DotenvExpandOptions`

## Returns

`DotenvExpandOptions`

## Example

```ts
const myEnv = {}
const env = {
  processEnv: myEnv,
  parsed: {
    WORD: 'World',
    HELLO: 'Hello ${WORD}'
  }
}
expandEnv.expand(env)

console.log(myEnv.HELLO) // Hello World
console.log(process.env.HELLO) // undefined
```
