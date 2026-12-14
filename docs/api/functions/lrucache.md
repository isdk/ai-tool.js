[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / \_lrucache

# Function: \_lrucache()

> **\_lrucache**(`this`, `args?`): `boolean` \| `Cache` \| `undefined`

Defined in: [@isdk/ai-tools/packages/ai-tool/src/funcs/lrucache.ts:73](https://github.com/isdk/ai-tool.js/blob/7754b309213a892d475e36fe0477381bb0eb13c1/src/funcs/lrucache.ts#L73)

The implementation behind every LRU-cache tool created by [createLRUCache](createLRUCache.md).

One entry point covers the whole cache API; what it does depends on which arguments you pass:

| Arguments | Effect | Returned value |
| --- | --- | --- |
| `{}` | nothing, unless `options` is given | the tool's `Cache` instance |
| `{ key }` | read the key | the stored value, `undefined` when absent or expired |
| `{ key, value }` | write the key (`value` may be any JSON-serialisable value) | `undefined` |
| `{ key, value: null }` | delete the key | `true` when the key existed |
| `{ options }` | replace the cache's default options | the tool's `Cache` instance |

## Parameters

### this

[`ToolFunc`](../classes/ToolFunc.md)

the `ToolFunc` the cache belongs to; the cache itself is its `cache` property, a
`secondary-cache` `Cache` instance (see [SecondaryCache](../variables/SecondaryCache.md)).

### args?

the operation to perform:
- `args.key` — the cache key. Omit it to inspect or reconfigure the cache instead of touching an
  entry.
- `args.value` — the value to store. `null` deletes the key; `undefined` (explicit or omitted) reads
  the key rather than writing it.
- `args.options` — with a `key`: per-write options for this item, an `ICacheSetOptions` object
  (`expires` in ms, `fixed`) or a number, which is the `expires` value. Without a `key`: the new
  default options for the whole cache, an `ICacheOptions` object (`capacity`, `maxWeight`, `expires`,
  `cleanInterval` in seconds, `weightOf`, `fixedCapacity`) or a number, which is the default
  `expires`.

#### key?

`string`

#### options?

`number` \| `ICacheOptions`

#### value?

`any`

## Returns

`boolean` \| `Cache` \| `undefined`

the tool's `Cache` instance when no `key` is given, a deletion flag for `value: null`, and
otherwise the stored value or `undefined` (after a write, or on a miss) — see the table above.

## Remarks

The return value is dynamic, so the declared type is the union `_Cache | boolean | undefined`. A
cache hit yields the stored value, which `secondary-cache` types as `any`; it flows into that union
unchecked, so narrow on the arguments you passed rather than on the inferred type. In practice this
function is reached through `ToolFunc.run()` — which returns `Promise<any>` anyway — rather than
called directly.

## Example

```ts
const tool = createLRUCache('myCache', { capacity: 100, expires: 60_000 })

tool.run({ key: 'a', value: 1 })   // write
tool.run({ key: 'a' })             // => 1
tool.run({ key: 'a', value: null })// => true
tool.run({ options: 5_000 })       // default expires -> 5s, => the Cache instance
```
