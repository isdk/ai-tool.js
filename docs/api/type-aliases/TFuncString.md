[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / TFuncString

# Type Alias: TFuncString

> **TFuncString** = `string`

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:238

The implementation of a tool function as a string.

The string must be a **function expression** (e.g. `'(a, b) => a + b'`,
`'function(a, b) { return a + b }'`, or `'function named(a) { return a }'`).
It is compiled at construction/registration time against the declared
[BaseFuncItem.scope](../interfaces/BaseFuncItem.md#scope), with [BaseFuncItem.scopeBind](../interfaces/BaseFuncItem.md#scopebind) deciding whether the scope's
values are captured while it compiles (`'snapshot'`) or read off the scope object on every call
(`'live'`). Bare expressions (e.g. `'a + b'`) evaluate to a value instead of a function
and are rejected with a clear error.

Security note: string funcs are compiled with `new Function`, so only pass
strings from trusted sources (e.g. your own persisted data).
