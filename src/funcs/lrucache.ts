import { Cache as _Cache } from 'secondary-cache'
import type { ICacheOptions } from 'secondary-cache'
import { ToolFunc } from '@isdk/tool-func'

/**
 * The LRU cache class from `secondary-cache`, re-exported so the cache objects handed out by
 * {@link createLRUCache} and {@link lrucache} can be typed and constructed from the same place as
 * the helpers that produce them.
 *
 * @remarks
 * Kept as a supported export for as long as the LRU-cache tool lives in this package. Once the tool
 * is extracted into its own package, this re-export becomes a plain pass-through and will be
 * deprecated in favour of `import { LRUCache } from 'secondary-cache'`.
 */
export {LRUCache} from 'secondary-cache'
/**
 * `Cache` from `secondary-cache` — the class the LRU-cache tool actually instantiates: every tool
 * made by {@link createLRUCache} owns one at `tool.cache`. `Cache extends LRUCache`, adding the
 * fixed-capacity tier (`fixed` set options and `fixedCapacity`).
 *
 * @remarks
 * Kept as a supported export for as long as the LRU-cache tool lives in this package. Once the tool
 * is extracted into its own package, this alias will be deprecated in favour of
 * `import { Cache } from 'secondary-cache'`.
 */
export const SecondaryCache = _Cache

/**
 * The implementation behind every LRU-cache tool created by {@link createLRUCache}.
 *
 * One entry point covers the whole cache API; what it does depends on which arguments you pass:
 *
 * | Arguments | Effect | Returned value |
 * | --- | --- | --- |
 * | `{}` | nothing, unless `options` is given | the tool's `Cache` instance |
 * | `{ key }` | read the key | the stored value, `undefined` when absent or expired |
 * | `{ key, value }` | write the key (`value` may be any JSON-serialisable value) | `undefined` |
 * | `{ key, value: null }` | delete the key | `true` when the key existed |
 * | `{ options }` | replace the cache's default options | the tool's `Cache` instance |
 *
 * @param this - the `ToolFunc` the cache belongs to; the cache itself is its `cache` property, a
 * `secondary-cache` `Cache` instance (see {@link SecondaryCache}).
 * @param args - the operation to perform:
 * - `args.key` — the cache key. Omit it to inspect or reconfigure the cache instead of touching an
 *   entry.
 * - `args.value` — the value to store. `null` deletes the key; `undefined` (explicit or omitted) reads
 *   the key rather than writing it.
 * - `args.options` — with a `key`: per-write options for this item, an `ICacheSetOptions` object
 *   (`expires` in ms, `fixed`) or a number, which is the `expires` value. Without a `key`: the new
 *   default options for the whole cache, an `ICacheOptions` object (`capacity`, `maxWeight`, `expires`,
 *   `cleanInterval` in seconds, `weightOf`, `fixedCapacity`) or a number, which is the default
 *   `expires`.
 * @returns the tool's `Cache` instance when no `key` is given, a deletion flag for `value: null`, and
 * otherwise the stored value or `undefined` (after a write, or on a miss) — see the table above.
 *
 * @remarks
 * The return value is dynamic, so the declared type is the union `_Cache | boolean | undefined`. A
 * cache hit yields the stored value, which `secondary-cache` types as `any`; it flows into that union
 * unchecked, so narrow on the arguments you passed rather than on the inferred type. In practice this
 * function is reached through `ToolFunc.run()` — which returns `Promise<any>` anyway — rather than
 * called directly.
 *
 * @example
 * ```ts
 * const tool = createLRUCache('myCache', { capacity: 100, expires: 60_000 })
 *
 * tool.run({ key: 'a', value: 1 })   // write
 * tool.run({ key: 'a' })             // => 1
 * tool.run({ key: 'a', value: null })// => true
 * tool.run({ options: 5_000 })       // default expires -> 5s, => the Cache instance
 * ```
 */
export function _lrucache(
  this: ToolFunc,
  args: {key?: string, value?: any, options?: ICacheOptions | number} = {},
): _Cache | boolean | undefined {
  const { key, value, options } = args

  if (key === undefined) {
    if (options) this.cache.setDefaultOptions(options)
  } else if (value === null) {
    return this.cache.del(key)
  } else if (value !== undefined) {
    return this.cache.set(key, value, options)
  } else {
    return this.cache.get(key)
  }
  return this.cache;
}

/**
 * Create — or reuse — a {@link ToolFunc} that owns its own `secondary-cache` cache.
 *
 * The tool is registered in the global `ToolFunc` registry under `name`, so it is callable by name
 * like any other tool, and its cache is reachable directly at `tool.cache`.
 *
 * @param name - the tool name. If a `ToolFunc` with this name already exists it is returned as-is,
 * keeping its existing cache; `options` is then ignored.
 * @param options - default options for the new cache: an `ICacheOptions` object (`capacity`,
 * `maxWeight`, `expires` in ms, `cleanInterval` in seconds, `weightOf`, `fixedCapacity`) or a number,
 * which is the default `expires` in milliseconds.
 * @returns the tool, whose `cache` property is a `Cache` instance (see {@link SecondaryCache}).
 *
 * @example
 * ```ts
 * const myCache = createLRUCache('myCache', { capacity: 100, expires: 60_000 })
 *
 * // directly through the cache object
 * myCache.cache.set('a', 1)
 * myCache.cache.get('a') // => 1
 *
 * // or through the tool interface (see {@link _lrucache} for the argument semantics)
 * myCache.run({ key: 'b', value: 2 })
 * myCache.run({ key: 'b' }) // => 2
 *
 * // expose it to RPC clients
 * myCache.register()
 * ```
 */
export function createLRUCache(name: string, options?: ICacheOptions | number) {
  let result = ToolFunc.get(name)
  if (!result) {
    result = new ToolFunc(name, {
      func: _lrucache,
      description: 'get/set LRU cache or return the LRUCache object',
      params: {
        key: { name: 'key', type: 'string', description: 'the key is undefined means change the default cache options' },
        value: { name: 'value', type: 'any', description: 'the value to store, if value is null means remove the key' },
        options: { name: 'options', type: 'object|number', description: 'the optional cache options:{capacity,expires,cleanInterval} or expires' },
      },
      result: 'any',
    })
    result.cache = new _Cache(options)
  }
  return result
}

/**
 * The default LRU-cache tool, created by `createLRUCache('lrucache')` when this module loads.
 *
 * Call `lrucache.register()` — or {@link registerCoreTools}, which does it for you — to expose it to
 * RPC clients; its cache is shared by everyone who reaches the tool by name.
 */
export const lrucache = createLRUCache('lrucache')
