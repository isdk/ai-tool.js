[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / SecondaryCache

# Variable: SecondaryCache

> `const` **SecondaryCache**: *typeof* `Cache` = `_Cache`

Defined in: [@isdk/ai-tools/packages/ai-tool/src/funcs/lrucache.ts:26](https://github.com/isdk/ai-tool.js/blob/7754b309213a892d475e36fe0477381bb0eb13c1/src/funcs/lrucache.ts#L26)

`Cache` from `secondary-cache` — the class the LRU-cache tool actually instantiates: every tool
made by [createLRUCache](../functions/createLRUCache.md) owns one at `tool.cache`. `Cache extends LRUCache`, adding the
fixed-capacity tier (`fixed` set options and `fixedCapacity`).

## Remarks

Kept as a supported export for as long as the LRU-cache tool lives in this package. Once the tool
is extracted into its own package, this alias will be deprecated in favour of
`import { Cache } from 'secondary-cache'`.
