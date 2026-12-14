[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / findPort

# ~~Function: findPort()~~

> **findPort**(`port`, `options?`): `Promise`\<`number`\>

Defined in: @isdk/util/dist/index.d.ts:1389

Finds an available port.

## Parameters

### port

`string` \| `number` \| `undefined`

The starting port number or a string representation of it. Defaults to 0 (random port).

### options?

`number` \| `FindPortOptions`

Either the retry count (number) or an options object.

## Returns

`Promise`\<`number`\>

A promise that resolves to the available port number.

## Remarks

The returned number is **advisory**. Availability is confirmed by binding a
temporary server, which is closed before this function resolves, so between
that close and the caller's own `listen()` another process can take the port.
The internal queue only serialises probes **within this process** — vitest
workers, sibling test runs and unrelated programs are not covered by it.

If the caller does not care which port it gets, pass `0` and let the kernel
pick one at `listen()` time: that is atomic and has no window at all.
If the caller must know the number in advance, prefer withFreePort,
which shrinks the window and recovers from the race instead of failing.
