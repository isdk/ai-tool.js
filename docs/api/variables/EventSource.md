[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / EventSource

# Variable: EventSource

> **EventSource**: `EventSourceConstructor`

Defined in: @isdk/ai-tools/node\_modules/.pnpm/eventsource@5.1.2/node\_modules/eventsource/dist/EventSource.d.ts:22

An `EventSource` instance opens a persistent connection to an HTTP server, which sends events
in `text/event-stream` format. The connection remains open until closed by calling `.close()`.

## Example

```js
const eventSource = new EventSource('https://example.com/stream')
eventSource.addEventListener('error', (error) => {
  console.error(error)
})
eventSource.addEventListener('message', (event) => {
 console.log('Received message:', event.data)
})
```
