# Developer's Guide: Real-time Events with EventServer & EventClient

This guide provides a comprehensive overview of the `EventServer` and `EventClient` system, a powerful solution for building real-time, bidirectional communication channels. Its core architecture is built on a **pluggable PubSub transport layer**, making it completely independent of any specific communication protocol. You can seamlessly use Server-Sent Events (SSE), WebSockets, IPC, or any other protocol by simply providing a compatible transport implementation.

**Prerequisite:** This document assumes you understand the base transport layer. If not, please review the [`transport.md`](./transport.md) first.

## Core Concept: The Unified Event Bus

The primary goal of this system is to create a seamless, bidirectional event bus that spans server and client — enabling decoupled communication across your application.

It separates **control** and **data** planes:

* 🛠️ **Control Plane (RPC)**: Client-to-server event forwarding is **opt-in per event**. Call `eventClient.forwardEvent('event.name')` to enable it. Afterwards, `.emit('event.name', data)` automatically triggers an RPC call (via primary transport), sending the **original event name** (e.g., `'ui.click'`). The server **automatically prefixes it with `client:`** (e.g., `'client:ui.click'`) when processing, to avoid naming conflicts and enforce namespace isolation.
* 📡 **Data Plane (PubSub)**: Event payloads — whether originating from the server or resulting from client events processed by the server — are delivered asynchronously to clients via a dedicated, abstract, pluggable PubSub transport.

The key feature is **configurable event forwarding**:

* 🔁 The server can be configured to listen to its internal global `eventBus` and automatically relay selected events to subscribed clients via PubSub.
* 🔁 **Client → Server event forwarding requires two explicit, independent opt-ins:**
  1. **Client-side**: Call `eventClient.forwardEvent('event.name')` to enable RPC publishing for that specific event.
  2. **Server-side**: Set `EventServer.autoInjectToLocalBus = true` to allow received events (after being prefixed with `client:`) to be emitted on the server’s internal event bus.

    ```ts
    // Step 1: Client enables forwarding for a specific event
    eventClient.forwardEvent('ui.click');

    // Step 2: Server enables processing of client-originated events
    EventServer.autoInjectToLocalBus = true;
    ```

    ⚠️ **Important**: The event handling methods (`.on()`, `.off()`, `.emit()` etc) are **not native** to `EventClient` and `EventServer`. Their event capabilities must be **injected via the `backendEventable(...)` function**. Attempting to call these methods before injection will result in a `TypeError`.

This design creates a powerful, loosely-coupled architecture where components communicate through events without direct dependencies, location transparency, or transport concerns. The use of AOP (backendEventable) for capability injection ensures maximum flexibility, testability, and explicit opt-in behavior.

```md
┌──────────────────────────────────────────────────────────────────────────────┐
│                                                                              │
│  ┌────────────────┐     uses        ┌─────────────────────┐                  │
│  │ EventClient    │ ──────────────▶ │ ClientTransport     │                  │
│  │ - InjectEmitter│  (RPC Call)     │ (HTTP/WebSocket RPC)│                  │
│  │ - forwardEvent │ ◀─────────────▶ │                     │                  │
│  └────────────────┘                 └────────┬────────────┘                  │
│                                              │  RPC: publish('my.event')     │
│                                              ▼                               │
│                                    ┌─────────────────────┐                   │
│                                    │ ServerTransport     │                   │
│                                    │ (HTTP/WebSocket RPC)│                   │
│                                    └──────────┬──────────┘                   │
│                                               │                              │
│                                               ▼                              │
│                                    ┌─────────────────────────────┐           │
│                                    │   EventServer               │           │
│                                    │ - Inject Emitter            │           │
│                                    │ - autoInjectToLocalBus      │           │
│                                    │     emit('client:ui.click') │           │
│                                    └──────────┬──────────────────┘           │
│                                               │  Broadcast                   │
│                                               ▼                              │
│                                    ┌─────────────────────┐                   │
│                                    │PubSubServerTransport│                   │
│                                    │ (WebSocket/MQTT)    │                   │
│                                    └──────────┬──────────┘                   │
│                                               │  PubSub Message              │
│                                               ▼                              │
│                                    ┌─────────────────────┐                   │
│                                    │PubSubClientTransport│                   │
│                                    │ (WebSocket/MQTT)    │                   │
│                                    └──────────┬──────────┘                   │
│                                               │  Deliver Message             │
│                                               ▼                              │
│                                    ┌───────────────────────┐                 │
│                                    │   EventClient         │                 │
│                                    │ → Receive and trigger │                 │
│                                    │   local events        │                 │
│                                    └───────────────────────┘                 │
│                                                                              │
└──────────────────────────────────────────────────────────────────────────────┘
```

```mermaid
graph TD
    %% ========== Client Side ==========
    EC[EventClient<br><i>需 backendEventable 注入 .on/.off/.emit</i>]
    CT[ClientTransport<br><i>RPC: 发起 publish/subscribe</i>]
    PCT[PubSubClientTransport<br><i>接收服务端广播事件</i>]

    %% ========== Server Side ==========
    ES[EventServer<br><i>需 backendEventable 注入 .on/.off/.emit</i>]
    ST[ServerTransport<br><i>RPC: 接收 publish/subscribe</i>]
    PST[PubSubServerTransport<br><i>向客户端广播事件</i>]

    %% ========== Connections ==========
    EC -- "RPC: publish（'client:xxx', data）（需 forwardEvent）" --> CT
    CT -- "→ RPC 请求" --> ST
    ST -- "→ 交由 EventServer 处理" --> ES

    ES -- "PubSub: 广播事件" --> PST
    PST -- "→ PubSub 消息" --> PCT
    PCT -- "→ 交由 EventClient 分发" --> EC

    class EC client
    class ES server
    class CT,ST rpc
    class PCT,PST pubsub
```

### Aspect-Oriented Programming (AoP) and Event Emitters

A crucial concept is that `EventClient` (and `ClientTools` in general) can be enhanced with event emitter capabilities. By using a library like `events-ex`, you can give your client-side tool instances standard `on`, `off`, and `emit` methods. This allows `EventClient` to act as a local event bus that is transparently synchronized with the server.

> 💡 Event listening and emitting capabilities are injected into `EventClient` via the AOP-style `backendEventable(EventClient)` function, keeping the core class transport-agnostic and easily testable.

## Example: HTTP and Server-Sent Events (SSE)

### Architecture (SSE)

The following diagram illustrates how the components interact when using the provided SSE-based transport. Other transports (like WebSockets or IPC) would follow a similar pattern.

```mermaid
graph TD
    subgraph Client-Side
        C_App[Client Application]
        C_EventBus(Local Event Emitter)
        EC[EventClient] -- "uses" --> C_PubSub[SseClientPubSubTransport]
        C_Transport[HttpClientToolTransport]

        C_App -- "emit/on" --> C_EventBus
        EC -- "decorated with" --> C_EventBus
        C_PubSub -- "HTTP GET (SSE)" --> S_PubSub
        EC -- "RPC calls" --> C_Transport
    end

    subgraph Server-Side
        S_Transport[HttpServerToolTransport] -- "receives RPC" --> ES[EventServer]
        ES -- "delegates to" --> S_PubSub[SseServerPubSubTransport]
        S_PubSub -- "handles SSE connection" --> ES
        ES -- "interacts with" --> S_EventBus[Global Server EventBus]
        OtherServices[Other Server Logic] -- "emit/on" --> S_EventBus
    end

    subgraph "Network (HTTP)"
        C_Transport -- "RPC: POST /api/event" --> S_Transport
    end
```

### Server-Side Setup (SSE)

On the server, you must set the desired PubSub transport on the `EventServer` class. When a client makes a request to the `eventServer`'s `list` endpoint, the `EventServer` delegates the connection handling to the transport.

The event classes live in the standalone `@isdk/tool-event` package and the RPC transports in `@isdk/tool-rpc`; `@isdk/ai-tool` re-exports both, so either import path works.

```typescript
// In your server entry file (e.g., server.ts)
import { ResServerTools, HttpServerToolTransport } from '@isdk/tool-rpc';
import {
  eventServer,
  EventServer, // Import EventServer class
  SseServerPubSubTransport // Import the SSE transport
} from '@isdk/tool-event';

async function main() {
  // **Crucial Step: Set the PubSub transport for the server**
  EventServer.setPubSubTransport(new SseServerPubSubTransport());

  // Register the eventServer tool instance
  eventServer.register();

  const serverTransport = new HttpServerToolTransport();
  // Expose the registered tool definitions, then handle RPC calls under the same prefix.
  // The discovery prefix must end with '/' — clients request `<apiUrl>/`.
  serverTransport.addDiscoveryHandler('http://localhost:3000/api/', () => ResServerTools.toJSON());
  serverTransport.addRpcHandler('http://localhost:3000/api/');

  // ... start server
  await serverTransport.start({port: 3000})
}
```

### Client-Side Setup (SSE)

On the client, the setup is designed to be simple and robust. You set up your main RPC transport first, and then you set the PubSub transport. The `EventClient` is smart enough to automatically configure the PubSub transport with the static `EventClient.apiUrl`.

```typescript
// In your client-side code
import { HttpClientToolTransport, ResClientTools } from '@isdk/tool-rpc';
import {
  backendEventable,
  event,                    // the local event bus tool, needed by backendEventable
  EventClient,
  eventClient,
  SseClientPubSubTransport // Import the SSE transport
} from '@isdk/tool-event';

async function main() {
  const apiUrl = 'http://localhost:3000/api/';
  const clientTransport = new HttpClientToolTransport(apiUrl);
  // Register the transport for this apiUrl with the client transport manager.
  ResClientTools.setTransport(clientTransport);

  // **Crucial Step 1: Make the client eventable, and register the local event bus**
  // `.on`/`.off`/`.emit` are injected by backendEventable, which resolves its emitter
  // from the registered `event` (event-bus) tool — so register that tool first.
  event.register();
  backendEventable(EventClient);
  eventClient.register();

  // **Crucial Step 2: Pull the server's tool definitions.**
  // loadFrom assigns the server's RPC methods (sub/unsub/pub) onto the eventClient instance.
  EventClient.apiUrl = apiUrl;
  await EventClient.loadFrom();

  // **Crucial Step 3: Set the PubSub transport for the client**
  // `EventClient.apiUrl` must be set *before* `setPubSubTransport`, because that is
  // when the apiUrl is handed to the transport (via its optional `setApiRoot`).
  EventClient.setPubSubTransport(new SseClientPubSubTransport());

  // Now subscribe and listen — the connection is opened on demand.
  await eventClient.init(['server-tick']);
  // `backendEventable`'s `emit()` prepends the tool name, so listeners receive
  // (toolName, ...args) — the payload is the *second* argument.
  eventClient.on('server-tick', (toolName: string, data: any) => console.log('tick:', data));
}
```

> **Note on `EventSource`**: `SseClientPubSubTransport` uses the global `EventSource`, which browsers provide but Node only exposes behind a flag (run with `--experimental-eventsource` on Node 22, or install a polyfill such as the `eventsource` package and assign it to `globalThis.EventSource` before connecting).

> `eventClient` is the singleton `EventClient` instance named `'event'`, matching the `eventServer` the server registered. Registering it *before* `loadFrom()` means the loaded definition is merged into that same instance (instead of a fresh stub), so you keep using the `eventClient` import.

## Example: Electron IPC for Real-time Desktop Apps

For desktop applications built with Electron, the event system can operate over the built-in Inter-Process Communication (IPC) channels. This provides a highly efficient, real-time backend within your application shell without needing an HTTP server.

We will cover two scenarios: using IPC for Pub/Sub only, and a fully integrated approach where both RPC and Pub/Sub use IPC.

### Scenario 1: Standalone Pub/Sub over IPC

This approach is ideal if you only need a real-time eventing layer or if your main RPC communication uses a different transport (e.g., HTTP).

#### Main Process Setup (`main.ts`)

You only need to set up the `ElectronServerPubSubTransport` and tell it to start listening.

```typescript
// In your main Electron process (e.g., main.ts)
import { EventServer } from '@isdk/tool-event';
import { ElectronServerPubSubTransport } from '@isdk/tool-electron';

// 1. Define a unique namespace for your pub/sub channels.
//    A plain name or an `electron://` URI both work (the namespace is extracted either way).
const pubSubNamespace = 'electron://my-app-events';

// 2. Create an instance of the server transport.
const serverTransport = new ElectronServerPubSubTransport(pubSubNamespace);

// 3. Set the transport for the global EventServer.
EventServer.setPubSubTransport(serverTransport);

// 4. **Crucial Step: Activate the transport's IPC listeners.**
serverTransport.listen();

// Now the EventServer is ready. You can publish events from anywhere
// in the main process, and they will be sent to subscribed renderers.
console.log('[Main] Pub/Sub transport listening...');
setInterval(() => {
  EventServer.publish('server-tick', { timestamp: Date.now() });
}, 5000);
```

#### Renderer Process Setup (`renderer.ts`)

The client setup is also straightforward. You must configure the `EventClient` with the same namespace.

```typescript
// In your client-side code (e.g., renderer.ts)
import { EventClient, eventClient, event, backendEventable } from '@isdk/tool-event';
import { ElectronClientPubSubTransport } from '@isdk/tool-electron';

// 1. Use the same namespace as the server.
const pubSubNamespace = 'electron://my-app-events';

// 2. **Crucial Step: Configure the EventClient with the namespace.**
// The namespace determines which IPC channels the transport uses, and
// setPubSubTransport hands it to the transport (via its `setApiRoot`).
EventClient.apiUrl = pubSubNamespace;
EventClient.setPubSubTransport(new ElectronClientPubSubTransport());

// 3. Make the client eventable and register it (plus the local event bus it needs).
event.register();
backendEventable(EventClient);
eventClient.register();

// 4. Open the PubSub stream to the main process.
await eventClient.initEventStream(['server-tick']);

eventClient.on('server-tick', (toolName, data) => {
  console.log('Received tick from main process:', data);
  document.body.innerHTML = `Tick received at: ${data.timestamp}`;
});
```

> **Note on Security**: This simple example assumes `contextIsolation` is disabled. For modern, secure Electron apps, please see the integrated example below which includes a `preload.js` script.

> **Note on subscriptions**: `eventClient.subscribe()` is not available here — it also sends an RPC `sub` call, and this scenario has no RPC transport. The main-process transport only forwards an event to sessions that subscribed to it, so Pub/Sub-only apps need to arrange subscriptions themselves (e.g. through the transport directly). For the supported setup, use Scenario 2 below.

### Scenario 2: Integrated RPC and Pub/Sub over IPC

This is the recommended, fully-native approach for Electron apps. It provides both request-response (RPC) and real-time events over the same efficient IPC foundation. This requires a `preload.js` script to securely bridge the main and renderer processes.

#### Part 1: Preload Script (`preload.ts`)

This script acts as a secure bridge, exposing only the necessary IPC functions to the renderer process. Your `BrowserWindow` webPreferences should point to this file.

```typescript
// preload.ts
import { contextBridge, ipcRenderer, IpcRendererEvent } from 'electron';

// Define the API that will be exposed to the renderer process via `window.electronApi`
const electronApi = {
  // For RPC (invoke/handle)
  invoke: (channel: string, ...args: any[]) => ipcRenderer.invoke(channel, ...args),

  // For Pub/Sub (send/on)
  send: (channel: string, ...args: any[]) => ipcRenderer.send(channel, ...args),
  on: (channel: string, listener: (event: IpcRendererEvent, ...args: any[]) => void) => {
    ipcRenderer.on(channel, listener);
  },
  off: (channel: string, listener: (...args: any[]) => void) => {
    ipcRenderer.removeListener(channel, listener);
  },
};

// Securely expose the API to the renderer's window object
contextBridge.exposeInMainWorld('electronApi', electronApi);

// Optional: Define a type for your exposed API for better TypeScript support
export type ElectronApi = typeof electronApi;
```

#### Part 2: Main Process Setup (`main.ts`)

Here, we set up both the `IpcServerToolTransport` for RPC and the `ElectronServerPubSubTransport` for Pub/Sub.

```typescript
// main.ts
import { ResServerTools } from '@isdk/tool-rpc';
import { EventServer, eventServer } from '@isdk/tool-event';
import { IpcServerToolTransport, ElectronServerPubSubTransport } from '@isdk/tool-electron';

// Use a single, consistent namespace for all IPC channels.
// The `electron://` URI form is what the transports expect; its host becomes the namespace.
const channelNamespace = 'electron://my-app';

// --- 1. Register Tools ---
// Register the eventServer so its methods (sub, unsub, pub) can be called via RPC.
eventServer.register();

// --- 2. Setup IPC for standard RPC ---
const rpcTransport = new IpcServerToolTransport({ apiUrl: channelNamespace });
// This sets up handlers for the 'my-app:discover' and 'my-app:rpc' channels.
rpcTransport.addDiscoveryHandler(channelNamespace, () => ResServerTools.toJSON());
rpcTransport.addRpcHandler(channelNamespace, { registry: ResServerTools });
await rpcTransport.start();
console.log(`[Main] RPC transport started on namespace: ${channelNamespace}`);

// --- 3. Setup IPC for Pub/Sub ---
const pubsubTransport = new ElectronServerPubSubTransport(channelNamespace);
EventServer.setPubSubTransport(pubsubTransport);
pubsubTransport.listen(); // Activate the pub/sub listeners
console.log(`[Main] Pub/Sub transport listening on namespace: ${channelNamespace}`);
```

#### Part 3: Renderer Process Setup (`renderer.ts`)

The renderer will use the `electronApi` exposed by the preload script. To make this work seamlessly, you can create simple wrapper classes for your transports that use the bridged API instead of the raw `ipcRenderer`.

```typescript
// renderer.ts
import { ResClientTools } from '@isdk/tool-rpc';
import { EventClient, eventClient, event, backendEventable } from '@isdk/tool-event';
import { IpcClientToolTransport, ElectronClientPubSubTransport } from '@isdk/tool-electron';
import type { ElectronApi } from './preload';

// Make the bridged API available on the window object for TypeScript
declare global {
  interface Window { electronApi: ElectronApi; }
}

// --- Transports Using the Secure Bridge ---
// Both IPC transports accept an injectable bridge, so no subclassing is needed:
// the RPC transport uses `bridge.invoke`, the Pub/Sub transport uses `bridge.on/off/send`.

async function main() {
  const channelNamespace = 'electron://my-app';

  // 1. RPC over the bridged `invoke`
  const rpcTransport = new IpcClientToolTransport(channelNamespace, {
    bridge: window.electronApi,
  });
  ResClientTools.setTransport(rpcTransport);

  // 2. Pub/Sub over the bridged `on`/`off`/`send`
  EventClient.apiUrl = channelNamespace;
  EventClient.setPubSubTransport(new ElectronClientPubSubTransport(channelNamespace, {
    bridge: window.electronApi,
  }));

  // 3. Local event bus + emitter ability, then the client event tool
  event.register();
  backendEventable(EventClient);
  eventClient.register();

  // 4. Pull the main process's tool definitions; this adds the sub/unsub/pub methods
  //    to eventClient, which subscribe() needs.
  await EventClient.loadFrom();

  // Now you can use RPC and Pub/Sub together seamlessly and securely!
  await eventClient.subscribe('server-time');
  eventClient.on('server-time', (toolName, data) => {
    console.log('Received time from main:', data);
  });
}

main();
```

---

## General Usage (Transport-Agnostic)

Once the setup is complete, the API for using the event bus is the same regardless of the underlying transport.

### Forwarding and Publishing Events (Server-Side)

There are two ways to send events from the server to clients: through the global `eventBus` (standard approach) or by publishing directly to the transport (advanced approach).

#### Standard Approach: Forwarding from the Event Bus

The recommended and most common way to send events is to emit them on the global `eventBus`. You can configure the `eventServer` to automatically listen for specific events on this bus and forward them to subscribed clients. This creates a clean, decoupled architecture.

```typescript
import { eventServer, event } from '@isdk/tool-event'; // `event` provides the global eventBus

const eventBus = event.runSync();

// 1. Configure the server to forward events.
eventServer.forward(['user-updated', 'item-added']);

// 2. Now, any other part of your server can simply emit events on the bus.
function updateUser(user: any) {
  eventBus.emit('user-updated', { userId: user.id, status: 'active' });
}
```

#### Advanced Approach: Direct Publishing to the Transport

For special cases where you need to bypass the global `eventBus` and send an event directly to the transport layer, you can use the static `EventServer.publish()` method.

This is an advanced feature. For it to work correctly, the client must have explicitly registered its interest in the event at the transport level, typically by using `eventClient.init(['event-name'])`.

```typescript
import { EventServer } from '@isdk/tool-event';

// The signature is: `publish(event: string, data: any, target?: { clientId: string | string[] })`.

// 1. Broadcast to all clients that used init() to subscribe to 'broadcast-message'.
function sendBroadcast() {
    EventServer.publish('broadcast-message', { message: 'Server is restarting soon!' });
}

// 2. Send a targeted event to a specific client.
function sendDirectMessage(clientId: string, message: string) {
    const target = { clientId };
    EventServer.publish('private-message', { text: message }, target);
}
```

### Receiving and Distinguishing Events on the Server

A key design feature of the event system is the clear, safe separation between events originating from the server's internal logic and events published by clients. This is achieved by automatically prefixing all client-originated events with `client:`.

This mechanism prevents clients from accidentally or maliciously triggering sensitive internal events, and allows server-side plugins to focus on business logic without needing to manually check the origin of every event.

#### Enabling/Disabling Client Event Forwarding

By default, events published by clients are **not** forwarded to the server's internal event bus. This is a security-first approach that prevents unwanted side effects.

To enable this feature, you must set the static `autoInjectToLocalBus` property to `true` during your server setup.

```typescript
// In your server entry file
import { EventServer } from '@isdk/tool-event';

// Set to true to allow client events to be emitted on the server bus.
EventServer.autoInjectToLocalBus = true;
```

Only when this is set to `true` will the server emit `client:` prefixed events on its internal bus.

#### Example 1: Listening for an Internal Server Event

This is the standard way to listen for events that are part of the server's own workflow. This listener will **never** be triggered by a client publishing an event with the same name.

```typescript
import { event } from '@isdk/tool-event';
const eventBus = event.runSync();

// Listens for an event triggered only by server-side logic.
// e.g., eventBus.emit('data-updated', { id: 123 });
eventBus.on('data-updated', (data) => {
  console.log('Internal data has been updated. Refreshing cache...');
  // ...purely internal business logic
});
```

#### Example 2: Listening for a Client-Originated Event

To react to an event published by a client, you must explicitly listen for the event name with the `client:` prefix. The listener will also receive a metadata object containing the trusted, server-verified `clientId`.

```typescript
import { event } from '@isdk/tool-event';
const eventBus = event.runSync();

// A client publishes an event like:
// eventClient.publish({ event: 'user-action', data: { ... } });

// The server-side listener must use the 'client:' prefix.
eventBus.on('client:user-action', (data, meta) => {
  // meta is `{ event, sender }`; `sender` is the transport's server-side session,
  // which carries the trusted clientId (along with id, protocol, send, close, raw).
  const { clientId } = meta.sender;
  console.log(`User ${clientId} performed an action with data:`, data);
  // ...logic to handle the client interaction
});
```

### Subscribing, Listening, and Publishing (Client-Side)

```typescript
// **Subscribe and Listen**
await eventClient.subscribe(['user-updated', 'broadcast-message']);

eventClient.on('user-updated', (toolName: string, data: any) => {
  console.log('User updated on server!', data);
});

// **Publish an Event to the Server**
// This sends the event to the server. On the server's internal event bus,
// it will be prefixed and emitted as 'client:client-action'.
// Other clients will receive it as the original 'client-action'.
eventClient.publish({
    event: 'client-action',
    data: { action: 'button-click', value: 123 }
});

// **Forwarding Client Events (Recommended)**
eventClient.forwardEvent(['user-settings-changed']);

function onSettingsSave(newSettings: any) {
    // This emits the event on the local event bus. Because it was forwarded,
    // it will also be published to the server.
    eventClient.emit('user-settings-changed', newSettings);
}
```

This transport-agnostic architecture provides a clean, powerful, and decoupled way to build real-time, interactive applications. By separating the event logic from the communication protocol, you can choose the best transport for your needs while maintaining a consistent, unified event model.

---

## Implementing a Custom PubSub Transport

For developers who need to integrate a different messaging protocol (e.g., WebSockets, MQTT), you can create your own transport by implementing the server-side and client-side PubSub interfaces.

### Server-Side: `IPubSubServerTransport`

The server-side implementation is responsible for managing client connections and broadcasting events. You implement the `IPubSubServerTransport` interface exported by `@isdk/tool-event`.

The core interface is defined as follows:

```typescript
export interface IPubSubServerTransport {
  readonly name: string;
  readonly protocol: 'sse' | 'ws' | 'ipc' | string;

  /**
   * Connects a client, establishing a persistent communication channel.
   *
   * This method is designed to be generic. Transport-specific details, such as
   * HTTP request/response objects, are passed inside the `options` parameter.
   * For protocols like SSE, initial events can be passed to be subscribed at connect time.
   *
   * @returns A `PubSubServerSession` representing the newly connected client session.
   */
  connect: (
    options?: {
      req: any; // e.g., http.IncomingMessage
      res: any; // e.g., http.ServerResponse
      clientId?: string;
      events?: string[];
      [k: string]: any;
    }
  ) => PubSubServerSession;

  /** Subscribe / unsubscribe an existing session to one or more events. */
  subscribe: (session: PubSubServerSession, events: string[]) => void;
  unsubscribe: (session: PubSubServerSession, events: string[]) => void;

  /**
   * Publishes an event from the server to clients.
   *
   * The `target` parameter allows for broadcasting (default) or
   * targeted delivery to specific client IDs.
   */
  publish: (
    event: string,
    data: any,
    target?: { clientId?: string | string[] },
    ctx?: PubSubCtx
  ) => void;

  // Lifecycle hooks to let the EventServer know about connections.
  onConnection: (cb: (session: PubSubServerSession) => void) => void;
  onDisconnect: (cb: (session: PubSubServerSession) => void) => void;

  /**
   * Optional: For bidirectional transports (e.g., WebSockets)
   * to handle messages received from the client.
   */
  onMessage?: (
    cb: (session: PubSubServerSession, event: string, data: any, ctx?: PubSubCtx) => void
  ) => void;

  /**
   * Optional: Resolve the session for an incoming RPC request, so `EventServer`
   * can attribute a `sub`/`unsub`/`pub` call to the right connection.
   * Recommended for security: derive the session from the transport's own state,
   * never from a client-supplied id.
   */
  getSessionFromReq?: (req: any) => PubSubServerSession | undefined;
}
```

By implementing this interface, your custom transport can be plugged directly into the `EventServer` using `EventServer.setPubSubTransport(new YourCustomTransport())`.

### Client-Side: `IPubSubClientTransport`

The client-side implementation is responsible for establishing a connection to the server and receiving events. This is defined by the `IPubSubClientTransport` interface exported by `@isdk/tool-event`.

The core interface is defined as follows:

```typescript
export interface IPubSubClientTransport {
  /**
   * Establishes a connection to a server endpoint.
   * @param url The path of the endpoint, relative to the `apiRoot` configured on the transport. For advanced use or compatibility, this can also be a full, absolute URL.
   * @param params Optional parameters for the connection, such as initial event subscriptions.
   * @returns A `PubSubClientStream` instance representing the connection.
   */
  connect: (url: string, params?: any) => PubSubClientStream | Promise<PubSubClientStream>;

  /**
   * Optional. Disconnects a given stream.
   */
  disconnect?: (stream: PubSubClientStream) => void;

  /**
   * Optional. Configures the transport with a base URL.
   * If implemented, this allows the transport to resolve relative paths
   * passed to the `connect` method. This is called automatically by `EventClient.setPubSubTransport`,
   * which passes the current `EventClient.apiUrl`.
   * @param apiRoot The base URL for the API.
   */
  setApiRoot?: (apiRoot: string) => void;
}
```

The `EventClient` automatically hands its `apiUrl` to the transport's `setApiRoot`, making the system easy to use — set `EventClient.apiUrl` *before* `setPubSubTransport`. The `connect` method is the most critical part, as it decouples the `EventClient` from the specifics of how a connection is made: `EventClient` passes the event tool's name as a relative path, and the transport resolves it against that base URL.

By implementing both interfaces, you can enable the entire real-time event system over your chosen protocol.
