[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / isNoDeadlineTimeout

# Function: isNoDeadlineTimeout()

> **isNoDeadlineTimeout**(`value`): `boolean`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:246

超时协商里的一级是不是显式「不要死线」（`timeout: 0`，issue #8）。

只有数字 0 算：`undefined`（没配）与 `NaN`（读不出）都不算。
它不参与「取小」：`Math.min(0, 5000)` 把「无死线」当成「最小的那个超时」，
而 `rpc-timeout: 0` 到了服务端又被当成「没声明」——两头都不是意图。

## Parameters

### value

`any`

## Returns

`boolean`
