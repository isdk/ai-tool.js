[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / FuncCompiledSymbol

# Variable: FuncCompiledSymbol

> `const` **FuncCompiledSymbol**: unique `symbol`

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:1379

**`Internal`**

Marks a func this module compiled with the inputs it was compiled from: its *source*, the mode
and the scope object. It is what lets an exported func, a copied tool, or a changed `scope` be
rebuilt from source — a func the scope bound `this` into is a bound function and has no source of
its own to read back (`toString()` is native code).
