[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / RateLimit

# ~~Function: RateLimit()~~

> **RateLimit**(`rps`, `options?`): () => `Promise`\<`void`\>

Defined in: @isdk/util/dist/index.d.ts:1298

Creates a rate limiter function.

When the call frequency exceeds the configured `rps` (requests per second), the function
blocks the caller via a Promise, resolving once the rate is back within the limit.

## Parameters

### rps

`number`

The rate limit. Number of requests allowed per time window.

### options?

Configuration options.

#### timeUnit?

`number`

Time window in milliseconds. Defaults to 1000ms.

#### uniformDistribution?

`boolean`

Whether to enforce uniform distribution.
  - `false` (default): Allows bursting all quota at the start of the time window, then pauses until the window ends.
  - `true`: Spreads the quota evenly across the time window (e.g., 5 rps allows one request every 200ms).
    Recommended for sustained high-throughput scenarios (like reading files) to avoid burst spikes.

## Returns

An async rate-limited function. Call it to respect the rate limit.

() => `Promise`\<`void`\>

## Example

```ts
const lim = RateLimit(5); // Limit to 5 requests/second

async function processItems(items: string[]) {
  for (const item of items) {
    await lim(); // May block here
    await handle(item);
  }
}
```
