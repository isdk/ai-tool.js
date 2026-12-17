[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / ScopeBind

# Type Alias: ScopeBind

> **ScopeBind** = `"snapshot"` \| `"live"`

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:1366

How a declared [BaseFuncItem.scope](../interfaces/BaseFuncItem.md#scope) reaches the func.

- `'snapshot'` (default): the scope's values are bound as closure variables *while the func is
  compiled*. Replacing a value in the scope afterwards changes nothing — assign a new `scope` to
  rebind, or use `'live'`.
- `'live'`: the func is compiled against the scope *object* and resolves its free variables on
  every call, so replacing a value — the context kept under `scope.ctx`, for instance — needs no
  recompile.
