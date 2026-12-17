[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / readSSESessionCredential

# Function: readSSESessionCredential()

> **readSSESessionCredential**(`req?`): `string` \| `undefined`

Defined in: @isdk/ai-tools/packages/tool-event/dist/index.d.ts:247

The SSE resume credential on a request: header first, then query.

This is the reader the SSE wire needs; it deliberately says nothing about
`authorization`, which belongs to the RPC plane.

## Parameters

### req?

`IncomingMessage`

## Returns

`string` \| `undefined`
