[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / CancelableClientToolFunc

# Interface: CancelableClientToolFunc

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/browser.d.ts:157

开了能力之后，调用面返回的是 `TaskPromise`（挂了 `task` 句柄）。
没开过的类上没有这些成员——能力是 opt-in 的，类型上也得看得出来。

## Methods

### fetch()

> **fetch**(`objParam?`, `act?`, `subName?`, `fetchOptions?`): [`TaskPromise`](TaskPromise.md)\<`any`\>

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/browser.d.ts:161

#### Parameters

##### objParam?

`any`

##### act?

`any`

##### subName?

`any`

##### fetchOptions?

`any`

#### Returns

[`TaskPromise`](TaskPromise.md)\<`any`\>

***

### run()

> **run**(`params?`, `ctx?`): [`TaskPromise`](TaskPromise.md)\<`any`\>

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/browser.d.ts:158

#### Parameters

##### params?

`any`

##### ctx?

`any`

#### Returns

[`TaskPromise`](TaskPromise.md)\<`any`\>

***

### runSync()

> **runSync**(`params?`, `ctx?`): [`TaskPromise`](TaskPromise.md)\<`any`\>

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/browser.d.ts:159

#### Parameters

##### params?

`any`

##### ctx?

`any`

#### Returns

[`TaskPromise`](TaskPromise.md)\<`any`\>

***

### runWithPos()?

> `optional` **runWithPos**(...`args`): [`TaskPromise`](TaskPromise.md)\<`any`\>

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/browser.d.ts:160

#### Parameters

##### args

...`any`[]

#### Returns

[`TaskPromise`](TaskPromise.md)\<`any`\>
