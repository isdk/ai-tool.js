[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / lrucache

# Variable: lrucache

> `const` **lrucache**: [`ToolFunc`](../classes/ToolFunc.md)

Defined in: [@isdk/ai-tools/packages/ai-tool/src/funcs/lrucache.ts:144](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/funcs/lrucache.ts#L144)

The default LRU-cache tool, created by `createLRUCache('lrucache')` when this module loads.

Call `lrucache.register()` — or [registerCoreTools](../functions/registerCoreTools.md), which does it for you — to expose it to
RPC clients; its cache is shared by everyone who reaches the tool by name.
