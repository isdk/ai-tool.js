[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / createLRUCache

# Function: createLRUCache()

> **createLRUCache**(`name`, `options?`): [`ToolFunc`](../classes/ToolFunc.md)

Defined in: [@isdk/ai-tools/packages/ai-tool/src/funcs/lrucache.ts:120](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/funcs/lrucache.ts#L120)

Create — or reuse — a [ToolFunc](../classes/ToolFunc.md) that owns its own `secondary-cache` cache.

The tool is registered in the global `ToolFunc` registry under `name`, so it is callable by name
like any other tool, and its cache is reachable directly at `tool.cache`.

## Parameters

### name

`string`

the tool name. If a `ToolFunc` with this name already exists it is returned as-is,
keeping its existing cache; `options` is then ignored.

### options?

`number` \| `ICacheOptions`

default options for the new cache: an `ICacheOptions` object (`capacity`,
`maxWeight`, `expires` in ms, `cleanInterval` in seconds, `weightOf`, `fixedCapacity`) or a number,
which is the default `expires` in milliseconds.

## Returns

[`ToolFunc`](../classes/ToolFunc.md)

the tool, whose `cache` property is a `Cache` instance (see [SecondaryCache](../variables/SecondaryCache.md)).

## Example

```ts
const myCache = createLRUCache('myCache', { capacity: 100, expires: 60_000 })

// directly through the cache object
myCache.cache.set('a', 1)
myCache.cache.get('a') // => 1

// or through the tool interface (see {@link _lrucache} for the argument semantics)
myCache.run({ key: 'b', value: 2 })
myCache.run({ key: 'b' }) // => 2

// expose it to RPC clients
myCache.register()
```
