[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / EventSource

# Interface: EventSource

Defined in: @isdk/ai-tools/node\_modules/.pnpm/eventsource@5.1.2/node\_modules/eventsource/dist/EventSource.d.ts:22

An `EventSource` instance opens a persistent connection to an HTTP server, which sends events
in `text/event-stream` format. The connection remains open until closed by calling `.close()`.

Deliberately an `interface` and not a `class`: it lets consumers pass the native `EventSource`,
a mock, or any other implementation wherever this type is expected.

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

## Extends

- `EventTarget`

## Properties

### CLOSED

> `readonly` **CLOSED**: `2`

Defined in: @isdk/ai-tools/node\_modules/.pnpm/eventsource@5.1.2/node\_modules/eventsource/dist/EventSource.d.ts:40

ReadyState representing an EventSource connection that is closed (eg disconnected)

***

### CONNECTING

> `readonly` **CONNECTING**: `0`

Defined in: @isdk/ai-tools/node\_modules/.pnpm/eventsource@5.1.2/node\_modules/eventsource/dist/EventSource.d.ts:28

ReadyState representing an EventSource currently trying to connect

***

### onerror

> **onerror**: ((`this`, `ev`) => `unknown`) \| `null`

Defined in: @isdk/ai-tools/node\_modules/.pnpm/eventsource@5.1.2/node\_modules/eventsource/dist/EventSource.d.ts:69

[MDN Reference](https://developer.mozilla.org/docs/Web/API/EventSource/error_event)

***

### onmessage

> **onmessage**: ((`this`, `ev`) => `unknown`) \| `null`

Defined in: @isdk/ai-tools/node\_modules/.pnpm/eventsource@5.1.2/node\_modules/eventsource/dist/EventSource.d.ts:71

[MDN Reference](https://developer.mozilla.org/docs/Web/API/EventSource/message_event)

***

### onopen

> **onopen**: ((`this`, `ev`) => `unknown`) \| `null`

Defined in: @isdk/ai-tools/node\_modules/.pnpm/eventsource@5.1.2/node\_modules/eventsource/dist/EventSource.d.ts:73

[MDN Reference](https://developer.mozilla.org/docs/Web/API/EventSource/open_event)

***

### OPEN

> `readonly` **OPEN**: `1`

Defined in: @isdk/ai-tools/node\_modules/.pnpm/eventsource@5.1.2/node\_modules/eventsource/dist/EventSource.d.ts:34

ReadyState representing an EventSource connection that is open (eg connected)

***

### readyState

> `readonly` **readyState**: `number`

Defined in: @isdk/ai-tools/node\_modules/.pnpm/eventsource@5.1.2/node\_modules/eventsource/dist/EventSource.d.ts:51

Returns the state of this EventSource object's connection. It can have the values described below.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/EventSource/readyState)

Note: typed as `number` instead of `0 | 1 | 2` for compatibility with the `EventSource` interface,
defined in the TypeScript `dom` library.

***

### url

> `readonly` **url**: `string`

Defined in: @isdk/ai-tools/node\_modules/.pnpm/eventsource@5.1.2/node\_modules/eventsource/dist/EventSource.d.ts:59

Returns the URL providing the event stream.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/EventSource/url)

***

### withCredentials

> `readonly` **withCredentials**: `boolean`

Defined in: @isdk/ai-tools/node\_modules/.pnpm/eventsource@5.1.2/node\_modules/eventsource/dist/EventSource.d.ts:67

Returns true if the credentials mode for connection requests to the URL providing the event stream is set to "include", and false otherwise.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/EventSource/withCredentials)

## Methods

### addEventListener()

#### Call Signature

> **addEventListener**\<`K`\>(`type`, `listener`, `options?`): `void`

Defined in: @isdk/ai-tools/node\_modules/.pnpm/eventsource@5.1.2/node\_modules/eventsource/dist/EventSource.d.ts:74

Appends an event listener for events whose type attribute value is type. The callback argument sets the callback that will be invoked when the event is dispatched.

The options argument sets listener-specific options. For compatibility this can be a boolean, in which case the method behaves exactly as if the value was specified as options's capture.

When set to true, options's capture prevents callback from being invoked when the event's eventPhase attribute value is BUBBLING_PHASE. When false (or not present), callback will not be invoked when event's eventPhase attribute value is CAPTURING_PHASE. Either way, callback will be invoked if event's eventPhase attribute value is AT_TARGET.

When set to true, options's passive indicates that the callback will not cancel the event by invoking preventDefault(). This is used to enable performance optimizations described in § 2.8 Observing event listeners.

When set to true, options's once indicates that the callback will only be invoked once after which the event listener will be removed.

If an AbortSignal is passed for options's signal, then the event listener will be removed when signal is aborted.

The event listener is appended to target's event listener list and is not appended if it has the same type, callback, and capture.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/EventTarget/addEventListener)

##### Type Parameters

###### K

`K` *extends* keyof `EventSourceEventMap`

##### Parameters

###### type

`K`

###### listener

(`this`, `ev`) => `unknown`

###### options?

`boolean` \| `AddEventListenerOptions`

##### Returns

`void`

##### Overrides

`EventTarget.addEventListener`

#### Call Signature

> **addEventListener**(`type`, `listener`, `options?`): `void`

Defined in: @isdk/ai-tools/node\_modules/.pnpm/eventsource@5.1.2/node\_modules/eventsource/dist/EventSource.d.ts:75

Appends an event listener for events whose type attribute value is type. The callback argument sets the callback that will be invoked when the event is dispatched.

The options argument sets listener-specific options. For compatibility this can be a boolean, in which case the method behaves exactly as if the value was specified as options's capture.

When set to true, options's capture prevents callback from being invoked when the event's eventPhase attribute value is BUBBLING_PHASE. When false (or not present), callback will not be invoked when event's eventPhase attribute value is CAPTURING_PHASE. Either way, callback will be invoked if event's eventPhase attribute value is AT_TARGET.

When set to true, options's passive indicates that the callback will not cancel the event by invoking preventDefault(). This is used to enable performance optimizations described in § 2.8 Observing event listeners.

When set to true, options's once indicates that the callback will only be invoked once after which the event listener will be removed.

If an AbortSignal is passed for options's signal, then the event listener will be removed when signal is aborted.

The event listener is appended to target's event listener list and is not appended if it has the same type, callback, and capture.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/EventTarget/addEventListener)

##### Parameters

###### type

`string`

###### listener

(`this`, `event`) => `unknown`

###### options?

`boolean` \| `AddEventListenerOptions`

##### Returns

`void`

##### Overrides

`EventTarget.addEventListener`

#### Call Signature

> **addEventListener**(`type`, `listener`, `options?`): `void`

Defined in: @isdk/ai-tools/node\_modules/.pnpm/eventsource@5.1.2/node\_modules/eventsource/dist/EventSource.d.ts:76

Appends an event listener for events whose type attribute value is type. The callback argument sets the callback that will be invoked when the event is dispatched.

The options argument sets listener-specific options. For compatibility this can be a boolean, in which case the method behaves exactly as if the value was specified as options's capture.

When set to true, options's capture prevents callback from being invoked when the event's eventPhase attribute value is BUBBLING_PHASE. When false (or not present), callback will not be invoked when event's eventPhase attribute value is CAPTURING_PHASE. Either way, callback will be invoked if event's eventPhase attribute value is AT_TARGET.

When set to true, options's passive indicates that the callback will not cancel the event by invoking preventDefault(). This is used to enable performance optimizations described in § 2.8 Observing event listeners.

When set to true, options's once indicates that the callback will only be invoked once after which the event listener will be removed.

If an AbortSignal is passed for options's signal, then the event listener will be removed when signal is aborted.

The event listener is appended to target's event listener list and is not appended if it has the same type, callback, and capture.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/EventTarget/addEventListener)

##### Parameters

###### type

`string`

###### listener

`EventListenerOrEventListenerObject`

###### options?

`boolean` \| `AddEventListenerOptions`

##### Returns

`void`

##### Overrides

`EventTarget.addEventListener`

***

### close()

> **close**(): `void`

Defined in: @isdk/ai-tools/node\_modules/.pnpm/eventsource@5.1.2/node\_modules/eventsource/dist/EventSource.d.ts:87

Aborts any instances of the fetch algorithm started for this EventSource object, and sets the readyState attribute to CLOSED.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/EventSource/close)

#### Returns

`void`

***

### dispatchEvent()

> **dispatchEvent**(`event`): `boolean`

Defined in: @isdk/ai-tools/node\_modules/.pnpm/typescript@5.7.3/node\_modules/typescript/lib/lib.dom.d.ts:8719

Dispatches a synthetic event event to target and returns true if either event's cancelable attribute value is false or its preventDefault() method was not invoked, and false otherwise.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/EventTarget/dispatchEvent)

#### Parameters

##### event

`Event`

#### Returns

`boolean`

#### Inherited from

`EventTarget.dispatchEvent`

***

### removeEventListener()

#### Call Signature

> **removeEventListener**\<`K`\>(`type`, `listener`, `options?`): `void`

Defined in: @isdk/ai-tools/node\_modules/.pnpm/eventsource@5.1.2/node\_modules/eventsource/dist/EventSource.d.ts:77

Removes the event listener in target's event listener list with the same type, callback, and options.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/EventTarget/removeEventListener)

##### Type Parameters

###### K

`K` *extends* keyof `EventSourceEventMap`

##### Parameters

###### type

`K`

###### listener

(`this`, `ev`) => `unknown`

###### options?

`boolean` \| `EventListenerOptions`

##### Returns

`void`

##### Overrides

`EventTarget.removeEventListener`

#### Call Signature

> **removeEventListener**(`type`, `listener`, `options?`): `void`

Defined in: @isdk/ai-tools/node\_modules/.pnpm/eventsource@5.1.2/node\_modules/eventsource/dist/EventSource.d.ts:78

Removes the event listener in target's event listener list with the same type, callback, and options.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/EventTarget/removeEventListener)

##### Parameters

###### type

`string`

###### listener

(`this`, `event`) => `unknown`

###### options?

`boolean` \| `EventListenerOptions`

##### Returns

`void`

##### Overrides

`EventTarget.removeEventListener`

#### Call Signature

> **removeEventListener**(`type`, `listener`, `options?`): `void`

Defined in: @isdk/ai-tools/node\_modules/.pnpm/eventsource@5.1.2/node\_modules/eventsource/dist/EventSource.d.ts:79

Removes the event listener in target's event listener list with the same type, callback, and options.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/EventTarget/removeEventListener)

##### Parameters

###### type

`string`

###### listener

`EventListenerOrEventListenerObject`

###### options?

`boolean` \| `EventListenerOptions`

##### Returns

`void`

##### Overrides

`EventTarget.removeEventListener`
