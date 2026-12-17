[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / EventClient

# Class: EventClient

Defined in: @isdk/ai-tools/packages/tool-event/dist/event-server-f\_i13ElV.d.ts:100

Represents a client-side proxy for a remote tool function.

A `ClientTools` instance is a `ToolFunc` that, when executed, does not run
local code. Instead, it serializes the parameters and uses an injected
transport layer (`IClientToolTransport`) to make a remote procedure call
to its corresponding `ServerTools` counterpart.

These tools are typically created dynamically by loading definitions from a server.

## Extends

- [`ResClientTools`](ResClientTools.md)

## Indexable

> \[`name`: `string`\]: `any`

## Constructors

### Constructor

> **new EventClient**(`name`, `options?`, `config?`): `EventClient`

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:1128

Initializes a new `ToolFunc` instance.

If a named function is provided as the first argument (or in `options.func`),
and no name is explicitly provided, the instance will automatically inherit the function's name.

#### Parameters

##### name

`string` \| `Function` \| [`FuncItem`](../interfaces/FuncItem.md)

Can be a function name, a function implementation, or a configuration object.

##### options?

`any`

Configuration options if not provided in the first argument.
  Can also be a function-expression string (e.g. `'(a, b) => a + b'`) for the `(name, funcString)` form.
  An internal `_stack` property (a `Set`, used for cycle detection during registration) is
  consumed and removed here so it never becomes instance state.

##### config?

`any`

Optional config object, only used with the `(name, funcString, config)` form.

#### Returns

`EventClient`

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`constructor`](ResClientTools.md#constructor)

## Properties

### \_activeExact

> **\_activeExact**: `Set`\<`string`\>

Defined in: @isdk/ai-tools/packages/tool-event/dist/event-server-f\_i13ElV.d.ts:109

***

### \_activeRegexes

> **\_activeRegexes**: `Set`\<`string`\>

Defined in: @isdk/ai-tools/packages/tool-event/dist/event-server-f\_i13ElV.d.ts:110

***

### \_desiredExact

> **\_desiredExact**: `Set`\<`string`\>

Defined in: @isdk/ai-tools/packages/tool-event/dist/event-server-f\_i13ElV.d.ts:107

***

### \_desiredListeners

> **\_desiredListeners**: `Record`\<`string`, (`data`, `ctx?`) => `void`\>

Defined in: @isdk/ai-tools/packages/tool-event/dist/event-server-f\_i13ElV.d.ts:106

***

### \_desiredRegexes

> **\_desiredRegexes**: `Map`\<`string`, `RegExp`\>

Defined in: @isdk/ai-tools/packages/tool-event/dist/event-server-f\_i13ElV.d.ts:108

***

### \_forwardEvents

> **\_forwardEvents**: `Set`\<`string`\>

Defined in: @isdk/ai-tools/packages/tool-event/dist/event-server-f\_i13ElV.d.ts:111

***

### \_registry?

> `optional` **\_registry?**: *typeof* [`ToolFunc`](ToolFunc.md)

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:761

**`Internal`**

The registry class where this tool was originally registered.

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`_registry`](ResClientTools.md#_registry)

***

### \_stream

> **\_stream**: [`PubSubClientStream`](../interfaces/PubSubClientStream.md) \| `undefined`

Defined in: @isdk/ai-tools/packages/tool-event/dist/event-server-f\_i13ElV.d.ts:104

***

### \_streamEvents

> **\_streamEvents**: `string`[] \| `undefined`

Defined in: @isdk/ai-tools/packages/tool-event/dist/event-server-f\_i13ElV.d.ts:105

***

### $attributes

> **$attributes**: `Properties`

Defined in: property-manager.js/lib/index.d.ts:89

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`$attributes`](ResClientTools.md#attributes)

***

### action?

> `optional` **action?**: `"get"` \| `"post"` \| `"put"` \| `"delete"` \| `"patch"` \| `"list"` \| `"res"`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:103

The action to be used for the remote call. This typically represents an RPC method name.
Only for RESTful HTTP transports, it might be mapped to a standard HTTP method (e.g., GET, POST)

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`action`](ResClientTools.md#action)

***

### alias?

> `optional` **alias?**: `string` \| `string`[]

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:446

Optional aliases for the function name.

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`alias`](ResClientTools.md#alias)

***

### asyncFeatures?

> `optional` **asyncFeatures?**: `number`

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:463

A bitmask representing asynchronous features supported by the function, built from `AsyncFeatureBits`.
This allows the system to understand if a function supports capabilities like cancellation or multi-tasking.

#### See

`AsyncFeatureBits` from `./utils/async-features`

#### Example

```ts
import { AsyncFeatures } from './utils';
const func = new ToolFunc({
  name: 'cancellableTask',
  asyncFeatures: AsyncFeatures.Cancelable | AsyncFeatures.MultiTask,
  // ...
});
```

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`asyncFeatures`](ResClientTools.md#asyncfeatures)

***

### constructor

> **constructor**: `Function`

Defined in: @isdk/ai-tools/node\_modules/.pnpm/typescript@5.7.3/node\_modules/typescript/lib/lib.es5.d.ts:125

The initial value of Object.prototype.constructor is the standard built-in Object constructor.

#### Inherited from

`ResClientTools.constructor`

***

### ctx?

> `optional` **ctx?**: [`ToolFuncContext`](../interfaces/ToolFuncContext.md)

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:820

The execution context for the current function call.
Only available when isolated execution is enabled.

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`ctx`](ResClientTools.md#ctx)

***

### defaultOptions

> **defaultOptions**: `object`

Defined in: property-manager.js/lib/abstract.d-BOda6\_iP.d.ts:74

The default options for export and assign

#### assign?

> `optional` **assign?**: `IMergeOptions`

#### export?

> `optional` **export?**: `IMergeOptions`

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`defaultOptions`](ResClientTools.md#defaultoptions)

***

### depends?

> `optional` **depends?**: `object`

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:489

A map of dependencies this function has on other tool functions.
Declaring dependencies ensures that they are automatically registered when this function is registered.
This is crucial for building modular functions that rely on each other without needing to manage registration order manually.

#### Index Signature

\[`name`: `string`\]: [`ToolFunc`](ToolFunc.md)

#### Example

```ts
const helperFunc = new ToolFunc({ name: 'helper', func: () => 'world' });
const mainFunc = new ToolFunc({
  name: 'main',
  depends: {
    helper: helperFunc,
  },
  func() {
    // We can now safely run the dependency
    const result = this.runSync('helper');
    return `Hello, ${result}`;
  }
});
// When mainFunc is registered, helperFunc will be registered automatically.
mainFunc.register();
```

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`depends`](ResClientTools.md#depends)

***

### description

> **description**: `string`

Defined in: @isdk/ai-tools/packages/tool-event/dist/event-server-f\_i13ElV.d.ts:117

A detailed description of what the function does.

#### Overrides

[`ResClientTools`](ResClientTools.md).[`description`](ResClientTools.md#description)

***

### ebListener

> **ebListener**: (`this`, ...`args`) => `Promise`\<`void`\>

Defined in: @isdk/ai-tools/packages/tool-event/dist/event-server-f\_i13ElV.d.ts:126

#### Parameters

##### this

`Event`

##### args

...`any`[]

#### Returns

`Promise`\<`void`\>

***

### expectedDuration?

> `optional` **expectedDuration?**: `number`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:125

The expected duration of the remote call in milliseconds.

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`expectedDuration`](ResClientTools.md#expectedduration)

***

### fetchOptions?

> `optional` **fetchOptions?**: `any`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:108

Addtional options to be passed to the underlying `fetch` call in a transport.

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`fetchOptions`](ResClientTools.md#fetchoptions)

***

### isApi?

> `optional` **isApi?**: `boolean`

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:433

If true, indicates that this function should be treated as a server-side API.

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`isApi`](ResClientTools.md#isapi)

***

### name?

> `optional` **name?**: `string`

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:250

The unique name of the function.

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`name`](ResClientTools.md#name)

***

### nonExported1stChar

> **nonExported1stChar**: `string`

Defined in: property-manager.js/lib/abstract.d-BOda6\_iP.d.ts:78

the property with the default prefix '$' will not be exported.

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`nonExported1stChar`](ResClientTools.md#nonexported1stchar)

***

### params?

> `optional` **params?**: [`FuncParams`](../interfaces/FuncParams.md) \| [`FuncParam`](../interfaces/FuncParam.md)[]

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:256

Parameter definitions, which can be an object mapping names to definitions or an array for positional parameters.

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`params`](ResClientTools.md#params)

***

### result?

> `optional` **result?**: `string` \| `Record`\<`string`, `any`\>

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:262

The expected return type of the function, described as a string or a JSON schema object.

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`result`](ResClientTools.md#result)

***

### scope?

> `optional` **scope?**: `any`

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:291

The execution scope or context for the function: a **plain object** whose keys become the free
variables of the func. Pass the runtime context *under a key* of it — `scope.ctx`, typically —
rather than as the scope itself: only the scope's own enumerable string keys can bind, so a
class instance as the scope loses its prototype getters, its non-enumerable keys and its
Symbol keys (reported once, but the tool then runs locally and not after it is exported).

[BaseFuncItem.scopeBind](../interfaces/BaseFuncItem.md#scopebind) decides when the scope is read:

- `'snapshot'` (default) binds its values while the func is compiled; a value replaced later is
  not visible, while a new `scope` object rebinds the func;
- `'live'` resolves the names against the scope object on every call, so replacing a value —
  `scope.ctx` for instance — needs no recompile.

How a func value meets that contract:

- an empty or absent scope leaves a function value exactly as it is, so its lexical closure
  survives;
- a non-empty scope compiles the func from its own source, so everything it reads must come from
  the scope or from its parameters — a closure over the declaring module does not survive it, and
  the func must not depend on one; that source is also what gets exported to run elsewhere.

A [BaseFuncItem.setup](../interfaces/BaseFuncItem.md#setup) hook may provide the scope too: it is applied *before* the func is
compiled (see the lifecycle ability).

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`scope`](ResClientTools.md#scope)

***

### scopeBind?

> `optional` **scopeBind?**: [`ScopeBind`](../type-aliases/ScopeBind.md)

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:308

How the declared [BaseFuncItem.scope](../interfaces/BaseFuncItem.md#scope) reaches the func.

- `'snapshot'` (default): the scope's values are bound as closure variables while the func is
  compiled. Later replacements in the scope are not visible to it.
- `'live'`: the func is compiled against the scope object and resolves its free variables on
  every call, so the scope can be updated in place — hot-swapping `scope.ctx`, for example.

Unlike `scope` (runtime references, never exported), this *is* part of the exported record: it
says how the exported func string must be compiled wherever the tool ends up running. It is left
out of the record while it is still the default.

#### Default

```ts
'snapshot'
```

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`scopeBind`](ResClientTools.md#scopebind)

***

### stream?

> `optional` **stream?**: `boolean`

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:440

If true, indicates that the function has the *capability* to stream its output.
Whether a specific call is streamed is determined by a `stream` property in the runtime parameters.

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`stream`](ResClientTools.md#stream)

***

### tags?

> `optional` **tags?**: `string` \| `string`[]

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:314

Tags for grouping or filtering functions.

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`tags`](ResClientTools.md#tags)

***

### timeout?

> `optional` **timeout?**: `number` \| \{ `keepAliveOnTimeout?`: `boolean`; `streamIdleTimeout?`: `number`; `value`: `number`; \}

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/server-manager-DryfEPIN.d.ts:114

The timeout configuration for the remote call.
`0` (either as the number or as `{ value: 0 }`) disables the deadline entirely;
leave it `undefined` to inherit the dispatcher's `globalTimeout`.

#### Union Members

`number`

***

##### Type Literal

\{ `keepAliveOnTimeout?`: `boolean`; `streamIdleTimeout?`: `number`; `value`: `number`; \}

##### keepAliveOnTimeout?

> `optional` **keepAliveOnTimeout?**: `boolean`

Whether to keep the server-side function running after a timeout.

##### streamIdleTimeout?

> `optional` **streamIdleTimeout?**: `number`

The idle timeout for streaming responses in milliseconds.

##### value

> **value**: `number`

The hard timeout in milliseconds.

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`timeout`](ResClientTools.md#timeout)

***

### title?

> `optional` **title?**: `string`

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:503

A concise, human-readable title for the function, often used in UI or by AI.

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`title`](ResClientTools.md#title)

***

### \_pubSubTransport

> `static` **\_pubSubTransport**: [`IPubSubClientTransport`](../interfaces/IPubSubClientTransport.md) \| `undefined`

Defined in: @isdk/ai-tools/packages/tool-event/dist/event-server-f\_i13ElV.d.ts:101

***

### \_refCounts

> `protected` `static` **\_refCounts**: `object`

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:754

**`Internal`**

Tracks the number of active registration holds on each function name.
A function is truly removed only when its reference count drops to zero.

#### Index Signature

\[`name`: `string`\]: `number`

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`_refCounts`](ResClientTools.md#_refcounts)

***

### action?

> `static` `optional` **action?**: `string`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/browser.d.ts:33

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`action`](ResClientTools.md#action-1)

***

### aliases

> `static` **aliases**: `object`

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:746

A static map of aliases to their corresponding primary function names.

#### Index Signature

\[`name`: `string`\]: `string`

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`aliases`](ResClientTools.md#aliases)

***

### apiUrl?

> `static` `optional` **apiUrl?**: `string`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/browser.d.ts:38

The default API URL for this tools class.
If set, loadFrom and fetch will use this URL to find the transport.

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`apiUrl`](ResClientTools.md#apiurl)

***

### ctx?

> `static` `optional` **ctx?**: [`ToolFuncContext`](../interfaces/ToolFuncContext.md)

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:775

The static execution context for proxy classes created via ToolFunc.with().

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`ctx`](ResClientTools.md#ctx-1)

***

### dataPath

> `static` **dataPath**: `string`

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:769

A conventional property to designate a file path for saving the registered `ToolFunc` data.
Note: The `ToolFunc` class itself does not implement persistence logic. It is up to the
developer to use this path to save and load the `ToolFunc.items` registry if needed.

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`dataPath`](ResClientTools.md#datapath)

***

### fetchOptions?

> `static` `optional` **fetchOptions?**: `any`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/browser.d.ts:42

The default fetch options for this tools class.

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`fetchOptions`](ResClientTools.md#fetchoptions-1)

***

### items

> `static` **items**: [`Funcs`](../interfaces/Funcs.md)

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:740

A static registry of all `ToolFunc` implementations, indexed by their primary name.

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`items`](ResClientTools.md#items)

## Accessors

### active

#### Get Signature

> **get** **active**(): `boolean`

Defined in: @isdk/ai-tools/packages/tool-event/dist/event-server-f\_i13ElV.d.ts:115

##### Returns

`boolean`

***

### ~~apiRoot~~

#### Get Signature

> **get** **apiRoot**(): `string` \| `undefined`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/browser.d.ts:99

##### Deprecated

Use apiUrl instead.

##### Returns

`string` \| `undefined`

The root endpoint for the remote service.

#### Deprecated

Use `transport` instead.

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`apiRoot`](ResClientTools.md#apiroot)

***

### apiUrl

#### Get Signature

> **get** **apiUrl**(): `string` \| `undefined`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/browser.d.ts:100

##### Returns

`string` \| `undefined`

#### Set Signature

> **set** **apiUrl**(`v`): `void`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/browser.d.ts:101

##### Parameters

###### v

`string` \| `undefined`

##### Returns

`void`

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`apiUrl`](ResClientTools.md#apiurl-1)

***

### clientId

#### Get Signature

> **get** **clientId**(): `string` \| `undefined`

Defined in: @isdk/ai-tools/packages/tool-event/dist/event-server-f\_i13ElV.d.ts:113

##### Returns

`string` \| `undefined`

***

### transport

#### Get Signature

> **get** **transport**(): [`IClientToolTransport`](../interfaces/IClientToolTransport.md) \| `undefined`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/browser.d.ts:105

Gets the transport instance for this tool.

##### Returns

[`IClientToolTransport`](../interfaces/IClientToolTransport.md) \| `undefined`

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`transport`](ResClientTools.md#transport)

***

### pubSubTransport

#### Get Signature

> **get** `static` **pubSubTransport**(): [`IPubSubClientTransport`](../interfaces/IPubSubClientTransport.md)

Defined in: @isdk/ai-tools/packages/tool-event/dist/event-server-f\_i13ElV.d.ts:103

##### Returns

[`IPubSubClientTransport`](../interfaces/IPubSubClientTransport.md)

***

### transport

#### Get Signature

> **get** `static` **transport**(): `any`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/browser.d.ts:78

##### Deprecated

类上不存 transport——同一个类可以对着多个后端。要拿本次调用实际用的 transport：
`RpcClientTransportManager.instance.getClient(apiUrl)`（`apiUrl` 就是 `ClientTools.apiUrl` 或实例上的）；
实例上直接用 `someTool.transport`。

##### Returns

`any`

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`transport`](ResClientTools.md#transport-1)

## Methods

### \_func()

> **\_func**(`action`, `options`, `fetchOptions?`): `Promise`\<`any`\>

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/browser.d.ts:215

#### Parameters

##### action

`"get"` \| `"post"` \| `"put"` \| `"delete"` \| `"patch"` \| `"list"` \| `"res"`

##### options

[`RpcMethodsClientFuncParams`](../interfaces/RpcMethodsClientFuncParams.md)

##### fetchOptions?

`any`

#### Returns

`Promise`\<`any`\>

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`_func`](ResClientTools.md#_func)

***

### \_prepareContext()

> `protected` **\_prepareContext**(`params?`, `ctx?`): [`ToolFuncContext`](../interfaces/ToolFuncContext.md)

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:1187

**`Internal`**

Creates the final execution context (`this.ctx`) for a Shadow Instance.

NOTE: We MUST use 'this._prepareContext' (instance path) instead of
'Static._prepareContext' to allow AOP plugins (like CancelableAbility)
to hook into context preparation via method overloading ($_prepareContext).

#### Parameters

##### params?

`any`

##### ctx?

[`ToolFuncContext`](../interfaces/ToolFuncContext.md)

#### Returns

[`ToolFuncContext`](../interfaces/ToolFuncContext.md)

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`_prepareContext`](ResClientTools.md#_preparecontext)

***

### \_resolveAs()

> `protected` **\_resolveAs**(`name`, `params?`, `ctx?`): `object`

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:1262

**`Internal`**

Resolves a dependency by name into the concrete instance and execution context to call.

This is the shared resolution half of `runAs`/`runAsSync`: both need the same hierarchical
lookup and the same binding strategy, they only differ in which entry point of the resolved
tool they hand the call to (`run` vs `runSync`).

#### Parameters

##### name

`string`

The name or alias of the target function.

##### params?

`any`

Optional parameters to pass to the target function.

##### ctx?

[`ToolFuncContext`](../interfaces/ToolFuncContext.md)

The execution context.

#### Returns

`object`

The resolved instance and context.

##### context

> **context**: [`ToolFuncContext`](../interfaces/ToolFuncContext.md)

##### func

> **func**: [`ToolFunc`](ToolFunc.md)

#### Throws

`NotFoundError` If the target function cannot be found in the current lineage.

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`_resolveAs`](ResClientTools.md#_resolveas)

***

### \_shouldIsolate()

> `protected` **\_shouldIsolate**(`params?`, `ctx?`): `boolean`

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:1177

**`Internal`**

Determines if the function execution should be isolated into a "Shadow Instance".
Isolation creates a lightweight clone of the current tool to provide a unique `this.ctx`
for the duration of the call, preventing property collisions in concurrent environments.

When the `makeToolFuncLifecycle` ability has been installed, this gate also keeps `runSync`/
`runWithPosSync` out of a tool that is still *pending* across stacks (async `setup` in flight)
and refuses a strictly-paired tool (one with a `dispose` hook) that has not been `register()`ed.

#### Parameters

##### params?

`any`

The runtime parameters for the function call.

##### ctx?

[`ToolFuncContext`](../interfaces/ToolFuncContext.md)

The optional execution context provided by the user for this specific call (e.g., via `runSync(params, ctx)`).

#### Returns

`boolean`

`true` if a shadow instance should be created, otherwise `false`.

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`_shouldIsolate`](ResClientTools.md#_shouldisolate)

***

### arr2ObjParams()

> **arr2ObjParams**(`params`): `any`[]

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:1153

Converts an array of positional arguments into a named parameters object.
This is used internally to support functions defined with named parameters.

#### Parameters

##### params

`any`[]

An array of positional arguments.

#### Returns

`any`[]

An array containing a single parameters object.

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`arr2ObjParams`](ResClientTools.md#arr2objparams)

***

### assign()

> **assign**(`src`, `options?`): `this`

Defined in: property-manager.js/lib/abstract.d-BOda6\_iP.d.ts:106

Assign the values from the src object.

#### Parameters

##### src

`any`

the source object

##### options?

`IMergeOptions`

#### Returns

`this`

this object

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`assign`](ResClientTools.md#assign)

***

### assignMethods()

> **assignMethods**(`methods`): `void`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/browser.d.ts:217

#### Parameters

##### methods

`string`[]

#### Returns

`void`

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`assignMethods`](ResClientTools.md#assignmethods)

***

### assignProperty()

> **assignProperty**(`src`, `name`, `value`, `attrs?`, `options?`): `void`

Defined in: property-manager.js/lib/abstract.d-BOda6\_iP.d.ts:117

Assign a property of src to this object.

#### Parameters

##### src

`any`

the src object

##### name

`string`

the property name to assign

##### value

`any`

the property value to assign

##### attrs?

`any`

the attributes object

##### options?

`IMergeOptions`

#### Returns

`void`

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`assignProperty`](ResClientTools.md#assignproperty)

***

### assignPropertyTo()

> `abstract` **assignPropertyTo**(`dest`, `src`, `name`, `value`, `attrs?`, `options?`): `void`

Defined in: property-manager.js/lib/abstract.d-BOda6\_iP.d.ts:131

Assign the property value from the src to destination object.

#### Parameters

##### dest

`any`

The destination object

##### src

`any`

The src object

##### name

`string`

The property name

##### value

`any`

The property value

##### attrs?

`any`

The attributes object of the property

##### options?

`IMergeOptions`

#### Returns

`void`

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`assignPropertyTo`](ResClientTools.md#assignpropertyto)

***

### assignTo()

> **assignTo**(`dest?`, `options?`): `any`

Defined in: property-manager.js/lib/abstract.d-BOda6\_iP.d.ts:191

Assign this attributes to the dest object

#### Parameters

##### dest?

`any`

the destination object

##### options?

`IMergeOptions`

#### Returns

`any`

the dest object

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`assignTo`](ResClientTools.md#assignto)

***

### cleanup()?

> `optional` **cleanup**(`this`): `void` \| `Promise`\<`void`\>

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:427

A lifecycle hook called once at the **end of every call**, releasing whatever *that call*
acquired. It is the call-scoped twin of [BaseFuncItem.dispose](../interfaces/BaseFuncItem.md#dispose): while `dispose` is tied to
the instance's registration lifetime, `cleanup` is tied to a single `run()`.

Because the tools are executed through an isolated shadow instance, the body may park per-call
resources on `this` (`this.tx = begin()`) and `cleanup` releases exactly those — concurrent calls
cannot collide. Declaring `cleanup` is what makes that isolation automatic; no flag is needed.

It is invoked on every terminal path of the call, at most once: a synchronous result or throw, a
settled promise (resolve *and* reject), a returned `ReadableStream` (once that stream finishes,
fails or is cancelled), and an abort of the call's signal. Write it defensively (`this.tx?.rollback()`),
since a body that threw before acquiring anything still ends the call.

The hook may return a `Promise`. A synchronous entry point can only *initiate* that release (its
rejection is logged rather than thrown), while `run()`/`runWithPos()` already return a promise and
therefore resolve only after `cleanup` has settled. When both the body and `cleanup` fail, the two
errors are reported as one `AggregateError`.

NOTE: like [BaseFuncItem.setup](../interfaces/BaseFuncItem.md#setup) and [BaseFuncItem.dispose](../interfaces/BaseFuncItem.md#dispose), this hook is only invoked
by the `makeToolFuncLifecycle` ability. Install it once, on the registry class you actually use:
`const Tools = makeToolFuncLifecycle(ToolFunc)`.

#### Parameters

##### this

[`ToolFunc`](ToolFunc.md)

#### Returns

`void` \| `Promise`\<`void`\>

#### Example

```ts
const Tools = makeToolFuncLifecycle(ToolFunc);
const myFunc = new Tools({
  name: 'tx',
  func() {
    this.tx = db.begin();   // acquired whenever the body needs it, conditionally if you like
    return this.tx.query('select 1');
  },
  cleanup() { return this.tx?.commit() },  // <- runs when the call ends, however it ends
});
```

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`cleanup`](ResClientTools.md#cleanup)

***

### clone()

> **clone**(`options?`): `any`

Defined in: property-manager.js/lib/abstract.d-BOda6\_iP.d.ts:155

Create a new object with the same values of attributes.

#### Parameters

##### options?

`IMergeOptions`

#### Returns

`any`

the new object

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`clone`](ResClientTools.md#clone)

***

### cloneTo()

> **cloneTo**(`dest`, `options?`): `any`

Defined in: property-manager.js/lib/abstract.d-BOda6\_iP.d.ts:148

Create and assign the values to the destination object.

#### Parameters

##### dest

`any`

the destination object

##### options?

`IMergeOptions`

#### Returns

`any`

the new dest object

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`cloneTo`](ResClientTools.md#cloneto)

***

### close()

> **close**(): `void`

Defined in: @isdk/ai-tools/packages/tool-event/dist/event-server-f\_i13ElV.d.ts:156

#### Returns

`void`

***

### defineProperties()

> `abstract` **defineProperties**(`aProperties`): `any`

Defined in: property-manager.js/lib/abstract.d-BOda6\_iP.d.ts:89

Define the attributes of this object.

#### Parameters

##### aProperties

`SimplePropDescriptors`

the defined attributes of the object

#### Returns

`any`

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`defineProperties`](ResClientTools.md#defineproperties)

***

### delete()?

> `optional` **delete**(`__namedParameters`): `any`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/browser.d.ts:233

#### Parameters

##### \_\_namedParameters

[`ResClientFuncParams`](../interfaces/ResClientFuncParams.md)

#### Returns

`any`

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`delete`](ResClientTools.md#delete)

***

### dispose()?

> `optional` **dispose**(`this`): `void` \| `Promise`\<`void`\>

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:388

A lifecycle hook called once when the `ToolFunc` instance is **removed from the registry**,
i.e. when the reference count drops to zero or when `unregister` is forced. It is the exact
inverse of [BaseFuncItem.setup](../interfaces/BaseFuncItem.md#setup): releasing whatever `setup` acquired (connections,
logins, timers, subscriptions...).

The hook may return a `Promise`. Because the synchronous `unregister()` cannot await it, the
returned promise is tracked and its rejection is logged rather than thrown. Use
`unregisterAsync()` to await the teardown and observe the real error.

After a successful `dispose`, the instance is re-armed: registering it again re-runs `setup`.

NOTE: like [BaseFuncItem.setup](../interfaces/BaseFuncItem.md#setup), this hook is only invoked by the `makeToolFuncLifecycle`
ability. Install it once, on the registry class you actually use:
`const Tools = makeToolFuncLifecycle(ToolFunc)`.

#### Parameters

##### this

[`ToolFunc`](ToolFunc.md)

#### Returns

`void` \| `Promise`\<`void`\>

#### Example

```ts
const Tools = makeToolFuncLifecycle(ToolFunc);
const myFunc = new Tools({
  name: 'myFunc',
  setup() { this.conn = connect() },
  dispose() { this.conn.close() },
  func: () => 'ok',
});
myFunc.register();
myFunc.unregister(); // <- dispose runs here
```

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`dispose`](ResClientTools.md#dispose)

***

### esListener()

> **esListener**(`evtType`, `data`, `ctx?`): `void`

Defined in: @isdk/ai-tools/packages/tool-event/dist/event-server-f\_i13ElV.d.ts:125

#### Parameters

##### evtType

`string`

##### data

`any`

##### ctx?

[`PubSubCtx`](../type-aliases/PubSubCtx.md)

#### Returns

`void`

***

### exportTo()

> **exportTo**(`dest`, `options?`): `any`

Defined in: property-manager.js/lib/abstract.d-BOda6\_iP.d.ts:173

Export attributes to the dest json object.

#### Parameters

##### dest

`any`

the destination object

##### options?

`IExportOptions`

#### Returns

`any`

the dest object.

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`exportTo`](ResClientTools.md#exportto)

***

### fetch()

> **fetch**(`options`, `action`, ...`args`): `Promise`\<`any`\>

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/browser.d.ts:237

#### Parameters

##### options

[`ResClientFuncParams`](../interfaces/ResClientFuncParams.md)

##### action

`"get"` \| `"post"` \| `"put"` \| `"delete"` \| `"patch"` \| `"list"` \| `"res"`

##### args

...`any`[]

#### Returns

`Promise`\<`any`\>

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`fetch`](ResClientTools.md#fetch)

***

### forwardEvent()

> **forwardEvent**(`events`): `void`

Defined in: @isdk/ai-tools/packages/tool-event/dist/event-server-f\_i13ElV.d.ts:145

forward local event(s) to server

subscribe these local events to forward/publish to server

Note: pls backendEventable(ClientTools or EventClient) first

#### Parameters

##### events

`string` \| `string`[]

#### Returns

`void`

***

### func()

> **func**(`options`): `Promise`\<`any`\>

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/browser.d.ts:216

The core implementation for a client-side tool. When a `ClientTools` instance
is "run", this `func` method is executed. It delegates the call to the
configured transport, which handles the network communication.

#### Parameters

##### options

[`RpcMethodsClientFuncParams`](../interfaces/RpcMethodsClientFuncParams.md)

#### Returns

`Promise`\<`any`\>

The result from the remote tool.

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`func`](ResClientTools.md#func)

***

### get()?

> `optional` **get**(`__namedParameters`): `any`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/browser.d.ts:230

#### Parameters

##### \_\_namedParameters

[`ResClientFuncParams`](../interfaces/ResClientFuncParams.md)

#### Returns

`any`

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`get`](ResClientTools.md#get)

***

### getEvtSource()

> **getEvtSource**(): `Promise`\<[`PubSubClientStream`](../interfaces/PubSubClientStream.md)\>

Defined in: @isdk/ai-tools/packages/tool-event/dist/event-server-f\_i13ElV.d.ts:114

#### Returns

`Promise`\<[`PubSubClientStream`](../interfaces/PubSubClientStream.md)\>

***

### getFunc()

> **getFunc**(`name?`): `Function` \| `undefined`

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:1275

Gets a bound function reference for execution with named parameters.
If a name is provided, it retrieves a different function from the registry.
Otherwise, it returns a bound version of this instance's `runSync`.

#### Parameters

##### name?

`string`

Optional name of the function to retrieve.

#### Returns

`Function` \| `undefined`

A function reference or `undefined` if not found.

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`getFunc`](ResClientTools.md#getfunc)

***

### getFuncWithPos()

> **getFuncWithPos**(`name?`): `any`

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:1329

Gets a bound function reference suitable for positional argument execution.
If a name is provided, it retrieves a different function from the registry.
Otherwise, it returns a bound version of this instance's `runWithPosSync`.

#### Parameters

##### name?

`string`

Optional name of the function to retrieve.

#### Returns

`any`

A function reference or `undefined` if not found.

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`getFuncWithPos`](ResClientTools.md#getfuncwithpos)

***

### getProperties()

> `abstract` **getProperties**(): `PropDescriptors`

Defined in: property-manager.js/lib/abstract.d-BOda6\_iP.d.ts:98

Get the defined attributes.

#### Returns

`PropDescriptors`

the descriptors of properties object

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`getProperties`](ResClientTools.md#getproperties)

***

### hasAsyncFeature()

> **hasAsyncFeature**(`feature`): `boolean`

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:1337

Checks if the current function instance supports a specific async feature.

#### Parameters

##### feature

[`AsyncFeatureBits`](../enumerations/AsyncFeatureBits.md)

The async feature bit to check for.

#### Returns

`boolean`

`true` if the feature is supported, otherwise `false`.

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`hasAsyncFeature`](ResClientTools.md#hasasyncfeature)

***

### hasOwnProperty()

> **hasOwnProperty**(`v`): `boolean`

Defined in: @isdk/ai-tools/node\_modules/.pnpm/typescript@5.7.3/node\_modules/typescript/lib/lib.es5.d.ts:140

Determines whether an object has a property with the specified name.

#### Parameters

##### v

`PropertyKey`

A property name.

#### Returns

`boolean`

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`hasOwnProperty`](ResClientTools.md#hasownproperty)

***

### init()

> **init**(`events`): `Promise`\<`any`\>

Defined in: @isdk/ai-tools/packages/tool-event/dist/event-server-f\_i13ElV.d.ts:155

#### Parameters

##### events

`string` \| `RegExp` \| (`string` \| `RegExp`)[]

#### Returns

`Promise`\<`any`\>

***

### initEventStream()

> **initEventStream**(`events?`): `Promise`\<[`PubSubClientStream`](../interfaces/PubSubClientStream.md)\>

Defined in: @isdk/ai-tools/packages/tool-event/dist/event-server-f\_i13ElV.d.ts:118

#### Parameters

##### events?

`string` \| `RegExp` \| (`string` \| `RegExp`)[]

#### Returns

`Promise`\<[`PubSubClientStream`](../interfaces/PubSubClientStream.md)\>

***

### initialize()

> **initialize**(`src?`): `this`

Defined in: property-manager.js/lib/abstract.d-BOda6\_iP.d.ts:139

Initialize object and assign attribute values from src if src exists.

#### Parameters

##### src?

`any`

#### Returns

`this`

this object.

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`initialize`](ResClientTools.md#initialize)

***

### isPrototypeOf()

> **isPrototypeOf**(`v`): `boolean`

Defined in: @isdk/ai-tools/node\_modules/.pnpm/typescript@5.7.3/node\_modules/typescript/lib/lib.es5.d.ts:146

Determines whether an object exists in another object's prototype chain.

#### Parameters

##### v

`Object`

Another object whose prototype chain is to be checked.

#### Returns

`boolean`

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`isPrototypeOf`](ResClientTools.md#isprototypeof)

***

### isSame()

> **isSame**(`src`, `options?`): `boolean`

Defined in: property-manager.js/lib/abstract.d-BOda6\_iP.d.ts:200

Check the src object whether “equals” this object.

#### Parameters

##### src

`any`

The source object

##### options?

`IMergeOptions`

#### Returns

`boolean`

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`isSame`](ResClientTools.md#issame)

***

### isStream()

> **isStream**(`params`): `boolean` \| `undefined`

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:1352

Determines if a function call should produce a stream.

The logic is as follows:
1. It first checks if the function is generally capable of streaming (`this.stream`).
2. If it is, it then checks if a `stream` parameter is formally declared in the function's `params` definition.
3. If both are true, the method returns the value of the `stream` property from the runtime `params` object.
Otherwise, it returns the function's static `stream` capability.

#### Parameters

##### params

`any`

The runtime parameters passed to the function call.

#### Returns

`boolean` \| `undefined`

`true` if the call should be streamed, `false` or `undefined` otherwise.

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`isStream`](ResClientTools.md#isstream)

***

### list()?

> `optional` **list**(`options?`): `any`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/browser.d.ts:234

#### Parameters

##### options?

[`ResClientFuncParams`](../interfaces/ResClientFuncParams.md)

#### Returns

`any`

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`list`](ResClientTools.md#list)

***

### mergeTo()

> **mergeTo**(`dest`, `options?`): `any`

Defined in: property-manager.js/lib/abstract.d-BOda6\_iP.d.ts:164

Merge this attributes to dest object.

#### Parameters

##### dest

`any`

The destination object

##### options?

`IMergeOptions`

#### Returns

`any`

the dest object.

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`mergeTo`](ResClientTools.md#mergeto)

***

### obj2ArrParams()

> **obj2ArrParams**(`params?`): `any`[]

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:1162

Converts a named parameters object into an array of positional arguments.
This is used for functions defined with positional parameters.

#### Parameters

##### params?

`any`

A named parameters object.

#### Returns

`any`[]

An array of positional arguments.

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`obj2ArrParams`](ResClientTools.md#obj2arrparams)

***

### post()?

> `optional` **post**(`options`): `any`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/browser.d.ts:231

#### Parameters

##### options

[`ResClientFuncParams`](../interfaces/ResClientFuncParams.md)

#### Returns

`any`

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`post`](ResClientTools.md#post)

***

### propertyIsEnumerable()

> **propertyIsEnumerable**(`v`): `boolean`

Defined in: @isdk/ai-tools/node\_modules/.pnpm/typescript@5.7.3/node\_modules/typescript/lib/lib.es5.d.ts:152

Determines whether a specified property is enumerable.

#### Parameters

##### v

`PropertyKey`

A property name.

#### Returns

`boolean`

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`propertyIsEnumerable`](ResClientTools.md#propertyisenumerable)

***

### put()?

> `optional` **put**(`__namedParameters`): `any`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/browser.d.ts:232

#### Parameters

##### \_\_namedParameters

[`ResClientFuncParams`](../interfaces/ResClientFuncParams.md)

#### Returns

`any`

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`put`](ResClientTools.md#put)

***

### register()

> **register**(): `boolean` \| [`ToolFunc`](ToolFunc.md)

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:1136

Registers the current `ToolFunc` instance into the static registry.
Also registers any declared dependencies.

#### Returns

`boolean` \| [`ToolFunc`](ToolFunc.md)

The instance itself upon successful registration, or `false` if it already exists.

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`register`](ResClientTools.md#register)

***

### run()

> **run**(`params?`, `ctx?`): `any`

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:1210

Executes the function asynchronously with a named parameters object.

Note: This method returns a `Promise` if the underlying function is asynchronous,
otherwise it may return the result synchronously.

#### Parameters

##### params?

`any`

The parameters object for the function.

##### ctx?

[`ToolFuncContext`](../interfaces/ToolFuncContext.md)

The execution context.

#### Returns

`any`

A promise or the direct result of the function's execution.

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`run`](ResClientTools.md#run)

***

### runAs()

> **runAs**(`name`, `params?`, `ctx?`): `any`

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:1224

Asynchronously executes another registered function by name.

Note: This method returns a `Promise` if the underlying function is asynchronous,
otherwise it may return the result synchronously.

#### Parameters

##### name

`string`

The name of the target function to run.

##### params?

`any`

Optional parameters to pass to the function.

##### ctx?

[`ToolFuncContext`](../interfaces/ToolFuncContext.md)

The execution context.

#### Returns

`any`

A promise or the direct result of the function's execution.

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`runAs`](ResClientTools.md#runas)

***

### runAsSync()

> **runAsSync**(`name`, `params?`, `ctx?`): `any`

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:1247

Executes another registered function by name, using hierarchical dependency resolution.

This method supports **Late-Binding Polymorphism**. It uses the `rootRegistry` and
`binding` strategy from the execution context to resolve dependencies.

### Binding Modes:
- `'auto'` (Default): **Lineage-Aware**. Uses late-binding only if the `rootRegistry`
  is a descendant of the tool's definition registry and has shadowed the dependency.
  Otherwise, uses early-binding for stability.
- `'early'`: **Safety First**. Always prefers the pre-bound instance from `depends`.
- `'late'`: **Forced Polymorphism**. Always resolves from the `rootRegistry`,
  ignoring the definer's environment.

#### Parameters

##### name

`string`

The name or alias of the target function to run.

##### params?

`any`

Optional parameters to pass to the target function.

##### ctx?

[`ToolFuncContext`](../interfaces/ToolFuncContext.md)

The execution context.

#### Returns

`any`

The result of the target function execution.

#### Throws

`NotFoundError` If the target function cannot be found in the current lineage.

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`runAsSync`](ResClientTools.md#runassync)

***

### runSync()

> **runSync**(`params?`, `ctx?`): `any`

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:1197

Executes the function synchronously with a named parameters object.

#### Parameters

##### params?

`any`

The parameters object for the function.

##### ctx?

[`ToolFuncContext`](../interfaces/ToolFuncContext.md)

The execution context.

#### Returns

`any`

The result of the function execution.

#### Throws

Will throw an error if an array of parameters is passed to a function that expects an object.

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`runSync`](ResClientTools.md#runsync)

***

### runWithPos()

> **runWithPos**(...`params`): `any`

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:1306

Executes the function asynchronously using positional arguments.

Note: This method returns a `Promise` if the underlying function is asynchronous,
otherwise it may return the result synchronously.

#### Parameters

##### params

...`any`[]

Positional arguments passed to the function.

#### Returns

`any`

A promise or the direct result of the function's execution.

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`runWithPos`](ResClientTools.md#runwithpos)

***

### runWithPosAs()

> **runWithPosAs**(`name`, ...`params`): `any`

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:1319

Asynchronously executes another function by name using positional arguments.

Note: This method returns a `Promise` if the underlying function is asynchronous,
otherwise it may return the result synchronously.

#### Parameters

##### name

`string`

The name of the target function to run.

##### params

...`any`[]

Positional arguments to pass to the function.

#### Returns

`any`

A promise or the direct result of the function's execution.

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`runWithPosAs`](ResClientTools.md#runwithposas)

***

### runWithPosAsSync()

> **runWithPosAsSync**(`name`, ...`params`): `any`

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:1294

Synchronously executes another function by name using positional arguments.
This is a convenience wrapper around the static `runWithPosSync()` method.

#### Parameters

##### name

`string`

The name of the target function to run.

##### params

...`any`[]

Positional arguments to pass to the function.

#### Returns

`any`

The result of the function execution.

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`runWithPosAsSync`](ResClientTools.md#runwithposassync)

***

### runWithPosSync()

> **runWithPosSync**(...`params`): `any`

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:1284

Executes the function synchronously using positional arguments.
If the function expects named parameters, it converts the arguments automatically.

#### Parameters

##### params

...`any`[]

Positional arguments passed to the function.

#### Returns

`any`

The result of the function execution.

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`runWithPosSync`](ResClientTools.md#runwithpossync)

***

### setActive()

> **setActive**(`v`): `Promise`\<`void`\>

Defined in: @isdk/ai-tools/packages/tool-event/dist/event-server-f\_i13ElV.d.ts:116

#### Parameters

##### v

`boolean`

#### Returns

`Promise`\<`void`\>

***

### setup()?

> `optional` **setup**(`this`, `options?`): `void` \| `Promise`\<`void`\>

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:356

A lifecycle hook called once when the `ToolFunc` instance is **registered**, and again after
it has been `dispose`d and re-registered. It is the exact inverse of [BaseFuncItem.dispose](../interfaces/BaseFuncItem.md#dispose).

It allows for initial setup, state configuration, or property modification on the instance.
The `this` context is the `ToolFunc` instance itself.

The hook may return a `Promise`. When it does, the instance is *pending* until that promise
settles: `run()` awaits it automatically, while `runSync()` refuses to execute and asks you to
use `run()` / `await tool.ready` instead. Use `registerAsync()` when you want registration
itself to wait for setup to finish.

NOTE: this hook is only *invoked* by the `makeToolFuncLifecycle` ability — a plain `ToolFunc`
stores it but never calls it. Install it once, on the registry class you actually use:
`const Tools = makeToolFuncLifecycle(ToolFunc)`.

Mutating `options` inside the hook still works (including after an `await`): the touched keys
are re-applied through the very same `initialize`/`assign` pipeline that built the instance.
A `scope` the hook provides — through `this.scope` or through the options object — is applied
before a string `func` is compiled, and a scope *change* rebuilds it (see
[BaseFuncItem.scope](../interfaces/BaseFuncItem.md#scope)).

#### Parameters

##### this

[`ToolFunc`](ToolFunc.md)

The `ToolFunc` instance the hook is bound to.

##### options?

[`FuncItem`](../interfaces/FuncItem.md)

The configuration options for the function.

#### Returns

`void` \| `Promise`\<`void`\>

#### Example

```ts
const Tools = makeToolFuncLifecycle(ToolFunc);
const myFunc = new Tools({
  name: 'myFunc',
  customState: 'initial',
  setup() {
    // `this` is the myFunc instance
    this.customState = 'configured';
  }
});
myFunc.register(); // <- setup runs here, not in the constructor
console.log(myFunc.customState); // Outputs: 'configured'
```

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`setup`](ResClientTools.md#setup)

***

### subscribe()

> **subscribe**(`events`): `Promise`\<`any`\>

Defined in: @isdk/ai-tools/packages/tool-event/dist/event-server-f\_i13ElV.d.ts:131

subscribe server event

#### Parameters

##### events

`string` \| `RegExp` \| (`string` \| `RegExp`)[]

#### Returns

`Promise`\<`any`\>

***

### toJSON()

> **toJSON**(): `any`

Defined in: property-manager.js/lib/abstract.d-BOda6\_iP.d.ts:182

#### Returns

`any`

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`toJSON`](ResClientTools.md#tojson)

***

### toLocaleString()

> **toLocaleString**(): `string`

Defined in: @isdk/ai-tools/node\_modules/.pnpm/typescript@5.7.3/node\_modules/typescript/lib/lib.es5.d.ts:131

Returns a date converted to a string using the current locale.

#### Returns

`string`

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`toLocaleString`](ResClientTools.md#tolocalestring)

***

### toObject()

> **toObject**(`options?`): `any`

Defined in: property-manager.js/lib/abstract.d-BOda6\_iP.d.ts:181

Convert the attributes to the json object

#### Parameters

##### options?

`any`

#### Returns

`any`

the json object.

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`toObject`](ResClientTools.md#toobject)

***

### toString()

> **toString**(): `string`

Defined in: @isdk/ai-tools/node\_modules/.pnpm/typescript@5.7.3/node\_modules/typescript/lib/lib.es5.d.ts:128

Returns a string representation of an object.

#### Returns

`string`

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`toString`](ResClientTools.md#tostring)

***

### unforwardEvent()

> **unforwardEvent**(`events`): `void`

Defined in: @isdk/ai-tools/packages/tool-event/dist/event-server-f\_i13ElV.d.ts:154

unforward local event(s) to server

unsubscribe these local events not to forward/publish to server

Note: pls backendEventable(ClientTools or EventClient) first

#### Parameters

##### events

`string` \| `string`[]

#### Returns

`void`

***

### unregister()

> **unregister**(`options?`): `any`

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:1144

Removes the current `ToolFunc` instance from the static registry.

#### Parameters

##### options?

`boolean` \| [`UnregisterOptions`](../interfaces/UnregisterOptions.md)

Unregistration options or a boolean force flag.

#### Returns

`any`

The instance that was unregistered.

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`unregister`](ResClientTools.md#unregister)

***

### unsubscribe()

> **unsubscribe**(`events`): `Promise`\<`any`\>

Defined in: @isdk/ai-tools/packages/tool-event/dist/event-server-f\_i13ElV.d.ts:136

unsubscribe server event

#### Parameters

##### events

`string` \| `RegExp` \| (`string` \| `RegExp`)[]

#### Returns

`Promise`\<`any`\>

***

### valueOf()

> **valueOf**(): `Object`

Defined in: @isdk/ai-tools/node\_modules/.pnpm/typescript@5.7.3/node\_modules/typescript/lib/lib.es5.d.ts:134

Returns the primitive value of the specified object.

#### Returns

`Object`

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`valueOf`](ResClientTools.md#valueof)

***

### with()

> **with**(`ctx`): `this`

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:813

Returns an isolated instance with the provided context.

#### Parameters

##### ctx

[`ToolFuncContext`](../interfaces/ToolFuncContext.md)

The context to use.

#### Returns

`this`

An isolated ToolFunc instance.

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`with`](ResClientTools.md#with)

***

### \_acquireDependencies()

> `protected` `static` **\_acquireDependencies**(`inst`, `stack?`): `void`

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:1079

#### Parameters

##### inst

[`ToolFunc`](ToolFunc.md)

##### stack?

`Set`\<`string`\>

#### Returns

`void`

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`_acquireDependencies`](ResClientTools.md#_acquiredependencies)

***

### \_decRefCount()

> `protected` `static` **\_decRefCount**(`name`): `number`

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:1078

#### Parameters

##### name

`string`

#### Returns

`number`

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`_decRefCount`](ResClientTools.md#_decrefcount)

***

### \_dependencyReleaseOrder()

> `protected` `static` **\_dependencyReleaseOrder**(`inst`): [`ToolFunc`](ToolFunc.md)[]

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:1100

**`Internal`**

The dependencies of `inst`, in the order they must be released: **reverse declaration order**.

A dependency is acquired — and therefore declared — before the tools that use it, and it must
be released after them. Reversing the acquisition order is the one convention that keeps both
directions correct: declare a dependency before the tool that uses it, and every dependency
outlives everything that depends on it. Declaration order is also the acquisition order, so a
single convention covers both ends of the lifetime.

#### Parameters

##### inst

[`ToolFunc`](ToolFunc.md)

#### Returns

[`ToolFunc`](ToolFunc.md)[]

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`_dependencyReleaseOrder`](ResClientTools.md#_dependencyreleaseorder)

***

### \_extractStack()

> `protected` `static` **\_extractStack**(`options`): `Set`\<`string`\> \| `undefined`

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:991

**`Internal`**

Consumes the internal cycle-detection stack from a normalized options object.

The stack (a `Set`) is a registration-call-scoped value carried internally via the
'_stack' property (used by recursive dependency registration). It is extracted and
removed so it never reaches instance state or serialization.

#### Parameters

##### options

`any`

The normalized options object (may be a ToolFunc instance).

#### Returns

`Set`\<`string`\> \| `undefined`

The extracted stack, if any.

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`_extractStack`](ResClientTools.md#_extractstack)

***

### \_getRegistrationAction()

> `protected` `static` **\_getRegistrationAction**(`name`, `override`): `"replace"` \| `"create"` \| `"shadow"` \| `"increment"`

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:977

**`Internal`**

Analyzes the registration context and determines the appropriate action.

#### Parameters

##### name

`string`

The function name to register.

##### override

Override options.

###### name?

`boolean`

#### Returns

`"replace"` \| `"create"` \| `"shadow"` \| `"increment"`

The determined registration action.

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`_getRegistrationAction`](ResClientTools.md#_getregistrationaction)

***

### \_incRefCount()

> `protected` `static` **\_incRefCount**(`name`): `void`

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:1077

#### Parameters

##### name

`string`

#### Returns

`void`

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`_incRefCount`](ResClientTools.md#_increfcount)

***

### \_isStillHeld()

> `protected` `static` **\_isStillHeld**(`name`): `boolean`

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:1088

**`Internal`**

Whether any tool currently registered in this layer names `name` in its `depends`.

Only *live* tools are considered, so a dependency owned by a parent layer never keeps a
locally-owned tool waiting — that tool's removal releases its own hold and stops there.

#### Parameters

##### name

`string`

#### Returns

`boolean`

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`_isStillHeld`](ResClientTools.md#_isstillheld)

***

### \_normalizeArguments()

> `protected` `static` **\_normalizeArguments**(`name`, `options?`): `any`

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:937

**`Internal`**

Internal helper to normalize arguments from various input patterns.
Priority: name (arg1) \> options (arg2).

#### Parameters

##### name

`string` \| `Function` \| [`ToolFunc`](ToolFunc.md) \| [`FuncItem`](../interfaces/FuncItem.md)

Primary config.

##### options?

`any`

Default config.

#### Returns

`any`

Normalized options object.

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`_normalizeArguments`](ResClientTools.md#_normalizearguments)

***

### \_normalizeRegisterArguments()

> `protected` `static` **\_normalizeRegisterArguments**(`name`, `options?`): [`RegisterOptions`](../interfaces/RegisterOptions.md)

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:1000

**`Internal`**

Normalizes the arguments passed to the `register` method into a unified `RegisterOptions` object.

#### Parameters

##### name

`string` \| `Function` \| [`ToolFunc`](ToolFunc.md) \| [`RegisterOptions`](../interfaces/RegisterOptions.md)

The primary identification or implementation.

##### options?

[`RegisterOptions`](../interfaces/RegisterOptions.md)

Additional or overriding configuration.

#### Returns

[`RegisterOptions`](../interfaces/RegisterOptions.md)

A normalized options object ready for registration.

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`_normalizeRegisterArguments`](ResClientTools.md#_normalizeregisterarguments)

***

### \_prepareContext()

> `static` **\_prepareContext**(`parentCtx?`, `ctx?`): [`ToolFuncContext`](../interfaces/ToolFuncContext.md)

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:804

**`Internal`**

Internal helper to prepare the execution context, maintaining the prototype chain.

#### Parameters

##### parentCtx?

[`ToolFuncContext`](../interfaces/ToolFuncContext.md)

The parent context to inherit from.

##### ctx?

[`ToolFuncContext`](../interfaces/ToolFuncContext.md)

The new context properties to apply.

#### Returns

[`ToolFuncContext`](../interfaces/ToolFuncContext.md)

The merged context.

DANGER - DO NOT "OPTIMIZE" UNLESS YOU UNDERSTAND:
1. Why NOT Object.assign(target, ctx) alone?
   Object.assign only copies 'own' properties. In nested calls (e.g., .with().with()),
   parent properties exist on the prototype. Using assign would drop all inherited
   context data (like traceId from a parent runner).
2. Why NOT Object.setPrototypeOf?
   It's a heavy performance killer in V8. We use Object.create(proto) instead.
3. Why check isPrototypeOf?
   If ctx is already in the chain, we return it to maintain identity and avoid
   redundant shadow layers, which is required by many AOP plugins and unit tests.

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`_prepareContext`](ResClientTools.md#_preparecontext-1)

***

### \_releaseDependencies()

> `protected` `static` **\_releaseDependencies**(`inst`): `void`

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:1101

#### Parameters

##### inst

[`ToolFunc`](ToolFunc.md)

#### Returns

`void`

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`_releaseDependencies`](ResClientTools.md#_releasedependencies)

***

### \_releaseInstance()

> `protected` `static` **\_releaseInstance**(`inst`): `void`

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:1112

**`Internal`**

Finalizes an instance that has just been physically removed from this layer.

The instance's own teardown comes **before** its dependencies are released: a dependency must
outlive everything that uses it, so a dependent's `dispose` still finds a live dependency to
give back what its `setup` took. The lifecycle ability overrides this to drive the `dispose`
hook — and to wait for an asynchronous teardown — between the two steps.

#### Parameters

##### inst

[`ToolFunc`](ToolFunc.md)

#### Returns

`void`

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`_releaseInstance`](ResClientTools.md#_releaseinstance)

***

### assign()

#### Call Signature

> `static` **assign**\<`T`, `U`\>(`target`, `source`): `T` & `U`

Defined in: @isdk/ai-tools/node\_modules/.pnpm/typescript@5.7.3/node\_modules/typescript/lib/lib.es2015.core.d.ts:286

Copy the values of all of the enumerable own properties from one or more source objects to a
target object. Returns the target object.

##### Type Parameters

###### T

`T` *extends* `object`

###### U

`U`

##### Parameters

###### target

`T`

The target object to copy to.

###### source

`U`

The source object from which to copy properties.

##### Returns

`T` & `U`

##### Inherited from

[`ResClientTools`](ResClientTools.md).[`assign`](ResClientTools.md#assign-1)

#### Call Signature

> `static` **assign**\<`T`, `U`, `V`\>(`target`, `source1`, `source2`): `T` & `U` & `V`

Defined in: @isdk/ai-tools/node\_modules/.pnpm/typescript@5.7.3/node\_modules/typescript/lib/lib.es2015.core.d.ts:295

Copy the values of all of the enumerable own properties from one or more source objects to a
target object. Returns the target object.

##### Type Parameters

###### T

`T` *extends* `object`

###### U

`U`

###### V

`V`

##### Parameters

###### target

`T`

The target object to copy to.

###### source1

`U`

The first source object from which to copy properties.

###### source2

`V`

The second source object from which to copy properties.

##### Returns

`T` & `U` & `V`

##### Inherited from

[`ResClientTools`](ResClientTools.md).[`assign`](ResClientTools.md#assign-1)

#### Call Signature

> `static` **assign**\<`T`, `U`, `V`, `W`\>(`target`, `source1`, `source2`, `source3`): `T` & `U` & `V` & `W`

Defined in: @isdk/ai-tools/node\_modules/.pnpm/typescript@5.7.3/node\_modules/typescript/lib/lib.es2015.core.d.ts:305

Copy the values of all of the enumerable own properties from one or more source objects to a
target object. Returns the target object.

##### Type Parameters

###### T

`T` *extends* `object`

###### U

`U`

###### V

`V`

###### W

`W`

##### Parameters

###### target

`T`

The target object to copy to.

###### source1

`U`

The first source object from which to copy properties.

###### source2

`V`

The second source object from which to copy properties.

###### source3

`W`

The third source object from which to copy properties.

##### Returns

`T` & `U` & `V` & `W`

##### Inherited from

[`ResClientTools`](ResClientTools.md).[`assign`](ResClientTools.md#assign-1)

#### Call Signature

> `static` **assign**(`target`, ...`sources`): `any`

Defined in: @isdk/ai-tools/node\_modules/.pnpm/typescript@5.7.3/node\_modules/typescript/lib/lib.es2015.core.d.ts:313

Copy the values of all of the enumerable own properties from one or more source objects to a
target object. Returns the target object.

##### Parameters

###### target

`object`

The target object to copy to.

###### sources

...`any`[]

One or more source objects from which to copy properties

##### Returns

`any`

##### Inherited from

[`ResClientTools`](ResClientTools.md).[`assign`](ResClientTools.md#assign-1)

***

### clear()

> `static` **clear**(): `void`

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:968

Resets the local registry by clearing all registered items, aliases, and reference counts.

In a hierarchical registry, this only clears properties "owned" by the current
layer. Inherited items from parent registries remain visible through the prototype chain.

Every tool this layer owns is released first, so its lifecycle actually runs: the tool — and
the dependencies it solely holds — gives back whatever `setup` acquired. Swapping the tables
alone would silently leak every one of them.

Like `unregister()`, teardown is only *initiated*, never awaited: an asynchronous `dispose`
cannot be waited for here, and since a dependency's release is chained behind its holder's, an
asynchronous teardown is still in flight while the next tool goes down. Use `clearAsync()`
(installed by the lifecycle ability) when the layer may hold asynchronous teardown.

#### Returns

`void`

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`clear`](ResClientTools.md#clear)

***

### connect()

> `static` **connect**\<`T`\>(`this`, `apiUrl`, `options?`): `T`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/browser.d.ts:52

Creates a scoped version of this Service class bound to a specific API URL.
This allows the same service definition to be used with multiple backends or protocols
without creating manual subclasses.

#### Type Parameters

##### T

`T` *extends* *typeof* [`ClientTools`](../@isdk/namespaces/ClientTools/README.md)

#### Parameters

##### this

`T`

##### apiUrl

`string`

The target API URL.

##### options?

`any`

Optional configuration for the transport or discovery.

#### Returns

`T`

A new anonymous class inheriting from the current one, with its own apiUrl and items.

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`connect`](ResClientTools.md#connect)

***

### create()

#### Call Signature

> `static` **create**(`o`): `any`

Defined in: @isdk/ai-tools/node\_modules/.pnpm/typescript@5.7.3/node\_modules/typescript/lib/lib.es5.d.ts:188

Creates an object that has the specified prototype or that has null prototype.

##### Parameters

###### o

`object` \| `null`

Object to use as a prototype. May be null.

##### Returns

`any`

##### Inherited from

[`ResClientTools`](ResClientTools.md).[`create`](ResClientTools.md#create)

#### Call Signature

> `static` **create**(`o`, `properties`): `any`

Defined in: @isdk/ai-tools/node\_modules/.pnpm/typescript@5.7.3/node\_modules/typescript/lib/lib.es5.d.ts:195

Creates an object that has the specified prototype, and that optionally contains specified properties.

##### Parameters

###### o

`object` \| `null`

Object to use as a prototype. May be null

###### properties

`PropertyDescriptorMap` & `ThisType`\<`any`\>

JavaScript object that contains one or more property descriptors.

##### Returns

`any`

##### Inherited from

[`ResClientTools`](ResClientTools.md).[`create`](ResClientTools.md#create)

***

### defineProperties()

> `static` **defineProperties**(`aTarget`, `aProperties`, `recreate?`): `any`

Defined in: property-manager.js/lib/index.d.ts:95

Adds one or more properties to an object, and/or modifies attributes of existing properties.

#### Parameters

##### aTarget

`any`

##### aProperties

`PropDescriptors`

##### recreate?

`boolean`

#### Returns

`any`

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`defineProperties`](ResClientTools.md#defineproperties-1)

***

### defineProperty()

> `static` **defineProperty**\<`T`\>(`o`, `p`, `attributes`): `T`

Defined in: @isdk/ai-tools/node\_modules/.pnpm/typescript@5.7.3/node\_modules/typescript/lib/lib.es5.d.ts:203

Adds a property to an object, or modifies attributes of an existing property.

#### Type Parameters

##### T

`T`

#### Parameters

##### o

`T`

Object on which to add or modify the property. This can be a native JavaScript object (that is, a user-defined object or a built in object) or a DOM object.

##### p

`PropertyKey`

The property name.

##### attributes

`PropertyDescriptor` & `ThisType`\<`any`\>

Descriptor for the property. It can be for a data property or an accessor property.

#### Returns

`T`

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`defineProperty`](ResClientTools.md#defineproperty)

***

### entries()

#### Call Signature

> `static` **entries**\<`T`\>(`o`): \[`string`, `T`\][]

Defined in: @isdk/ai-tools/node\_modules/.pnpm/typescript@5.7.3/node\_modules/typescript/lib/lib.es2017.object.d.ts:36

Returns an array of key/values of the enumerable own properties of an object

##### Type Parameters

###### T

`T`

##### Parameters

###### o

\{\[`s`: `string`\]: `T`; \} \| `ArrayLike`\<`T`\>

Object that contains the properties and methods. This can be an object that you created or an existing Document Object Model (DOM) object.

##### Returns

\[`string`, `T`\][]

##### Inherited from

[`ResClientTools`](ResClientTools.md).[`entries`](ResClientTools.md#entries)

#### Call Signature

> `static` **entries**(`o`): \[`string`, `any`\][]

Defined in: @isdk/ai-tools/node\_modules/.pnpm/typescript@5.7.3/node\_modules/typescript/lib/lib.es2017.object.d.ts:42

Returns an array of key/values of the enumerable own properties of an object

##### Parameters

###### o

Object that contains the properties and methods. This can be an object that you created or an existing Document Object Model (DOM) object.

##### Returns

\[`string`, `any`\][]

##### Inherited from

[`ResClientTools`](ResClientTools.md).[`entries`](ResClientTools.md#entries)

***

### fetch()

> `static` **fetch**(`name`, `objParam?`, ...`args`): `Promise`\<`any`\>

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/browser.d.ts:95

#### Parameters

##### name

`string`

##### objParam?

`any`

##### args

...`any`[]

#### Returns

`Promise`\<`any`\>

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`fetch`](ResClientTools.md#fetch-1)

***

### freeze()

#### Call Signature

> `static` **freeze**\<`T`\>(`f`): `T`

Defined in: @isdk/ai-tools/node\_modules/.pnpm/typescript@5.7.3/node\_modules/typescript/lib/lib.es5.d.ts:222

Prevents the modification of existing property attributes and values, and prevents the addition of new properties.

##### Type Parameters

###### T

`T` *extends* `Function`

##### Parameters

###### f

`T`

Object on which to lock the attributes.

##### Returns

`T`

##### Inherited from

[`ResClientTools`](ResClientTools.md).[`freeze`](ResClientTools.md#freeze)

#### Call Signature

> `static` **freeze**\<`T`, `U`\>(`o`): `Readonly`\<`T`\>

Defined in: @isdk/ai-tools/node\_modules/.pnpm/typescript@5.7.3/node\_modules/typescript/lib/lib.es5.d.ts:228

Prevents the modification of existing property attributes and values, and prevents the addition of new properties.

##### Type Parameters

###### T

`T` *extends* `object`

###### U

`U` *extends* `string` \| `number` \| `bigint` \| `boolean` \| `symbol`

##### Parameters

###### o

`T`

Object on which to lock the attributes.

##### Returns

`Readonly`\<`T`\>

##### Inherited from

[`ResClientTools`](ResClientTools.md).[`freeze`](ResClientTools.md#freeze)

#### Call Signature

> `static` **freeze**\<`T`\>(`o`): `Readonly`\<`T`\>

Defined in: @isdk/ai-tools/node\_modules/.pnpm/typescript@5.7.3/node\_modules/typescript/lib/lib.es5.d.ts:234

Prevents the modification of existing property attributes and values, and prevents the addition of new properties.

##### Type Parameters

###### T

`T`

##### Parameters

###### o

`T`

Object on which to lock the attributes.

##### Returns

`Readonly`\<`T`\>

##### Inherited from

[`ResClientTools`](ResClientTools.md).[`freeze`](ResClientTools.md#freeze)

***

### fromEntries()

#### Call Signature

> `static` **fromEntries**\<`T`\>(`entries`): `object`

Defined in: @isdk/ai-tools/node\_modules/.pnpm/typescript@5.7.3/node\_modules/typescript/lib/lib.es2019.object.d.ts:26

Returns an object created by key-value entries for properties and methods

##### Type Parameters

###### T

`T` = `any`

##### Parameters

###### entries

`Iterable`\<readonly \[`PropertyKey`, `T`\]\>

An iterable object that contains key-value entries for properties and methods.

##### Returns

`object`

##### Inherited from

[`ResClientTools`](ResClientTools.md).[`fromEntries`](ResClientTools.md#fromentries)

#### Call Signature

> `static` **fromEntries**(`entries`): `any`

Defined in: @isdk/ai-tools/node\_modules/.pnpm/typescript@5.7.3/node\_modules/typescript/lib/lib.es2019.object.d.ts:32

Returns an object created by key-value entries for properties and methods

##### Parameters

###### entries

`Iterable`\<readonly `any`[]\>

An iterable object that contains key-value entries for properties and methods.

##### Returns

`any`

##### Inherited from

[`ResClientTools`](ResClientTools.md).[`fromEntries`](ResClientTools.md#fromentries)

***

### getAllByTag()

> `static` **getAllByTag**(`tagName`): [`ToolFunc`](ToolFunc.md)[]

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:851

Retrieves all registered functions that have a specific tag.

#### Parameters

##### tagName

`string`

The tag to search for.

#### Returns

[`ToolFunc`](ToolFunc.md)[]

An array of matching `ToolFunc` instances.

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`getAllByTag`](ResClientTools.md#getallbytag)

***

### getByTag()

> `static` **getByTag**(`tagName`): [`ToolFunc`](ToolFunc.md) \| `undefined`

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:843

Finds the first registered function that has a specific tag.

#### Parameters

##### tagName

`string`

The tag to search for.

#### Returns

[`ToolFunc`](ToolFunc.md) \| `undefined`

The first matching `ToolFunc` instance, or `undefined` if none is found.

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`getByTag`](ResClientTools.md#getbytag)

***

### getFunc()

> `static` **getFunc**(`name`): `Function` \| `undefined`

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:894

Retrieves a bound, runnable function reference for a registered function.
This reference is suitable for execution with an object of named parameters.

#### Parameters

##### name

`string`

The name of the function.

#### Returns

`Function` \| `undefined`

A bound function reference, or `undefined` if not found.

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`getFunc`](ResClientTools.md#getfunc-1)

***

### getFuncWithPos()

> `static` **getFuncWithPos**(`name`): `any`

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:927

Retrieves a bound, runnable function reference for a registered function.
This reference is suitable for execution with positional arguments.

#### Parameters

##### name

`string`

The name of the function.

#### Returns

`any`

A bound function reference, or `undefined` if not found.

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`getFuncWithPos`](ResClientTools.md#getfuncwithpos-1)

***

### getOwnPropertyDescriptor()

> `static` **getOwnPropertyDescriptor**(`o`, `p`): `PropertyDescriptor` \| `undefined`

Defined in: @isdk/ai-tools/node\_modules/.pnpm/typescript@5.7.3/node\_modules/typescript/lib/lib.es5.d.ts:175

Gets the own property descriptor of the specified object.
An own property descriptor is one that is defined directly on the object and is not inherited from the object's prototype.

#### Parameters

##### o

`any`

Object that contains the property.

##### p

`PropertyKey`

Name of the property.

#### Returns

`PropertyDescriptor` \| `undefined`

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`getOwnPropertyDescriptor`](ResClientTools.md#getownpropertydescriptor)

***

### getOwnPropertyDescriptors()

> `static` **getOwnPropertyDescriptors**\<`T`\>(`o`): \{ \[P in string \| number \| symbol\]: TypedPropertyDescriptor\<T\[P\]\> \} & `object`

Defined in: @isdk/ai-tools/node\_modules/.pnpm/typescript@5.7.3/node\_modules/typescript/lib/lib.es2017.object.d.ts:48

Returns an object containing all own property descriptors of an object

#### Type Parameters

##### T

`T`

#### Parameters

##### o

`T`

Object that contains the properties and methods. This can be an object that you created or an existing Document Object Model (DOM) object.

#### Returns

\{ \[P in string \| number \| symbol\]: TypedPropertyDescriptor\<T\[P\]\> \} & `object`

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`getOwnPropertyDescriptors`](ResClientTools.md#getownpropertydescriptors)

***

### getOwnPropertyNames()

> `static` **getOwnPropertyNames**(`o`): `string`[]

Defined in: @isdk/ai-tools/node\_modules/.pnpm/typescript@5.7.3/node\_modules/typescript/lib/lib.es5.d.ts:182

Returns the names of the own properties of an object. The own properties of an object are those that are defined directly
on that object, and are not inherited from the object's prototype. The properties of an object include both fields (objects) and functions.

#### Parameters

##### o

`any`

Object that contains the own properties.

#### Returns

`string`[]

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`getOwnPropertyNames`](ResClientTools.md#getownpropertynames)

***

### getOwnPropertySymbols()

> `static` **getOwnPropertySymbols**(`o`): `symbol`[]

Defined in: @isdk/ai-tools/node\_modules/.pnpm/typescript@5.7.3/node\_modules/typescript/lib/lib.es2015.core.d.ts:319

Returns an array of all symbol properties found directly on object o.

#### Parameters

##### o

`any`

Object to retrieve the symbols from.

#### Returns

`symbol`[]

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`getOwnPropertySymbols`](ResClientTools.md#getownpropertysymbols)

***

### getProperties()

> `static` **getProperties**(): `PropDescriptors`

Defined in: property-manager.js/lib/index.d.ts:94

get all properties descriptor include inherited.

#### Returns

`PropDescriptors`

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`getProperties`](ResClientTools.md#getproperties-1)

***

### getPrototypeOf()

> `static` **getPrototypeOf**(`o`): `any`

Defined in: @isdk/ai-tools/node\_modules/.pnpm/typescript@5.7.3/node\_modules/typescript/lib/lib.es5.d.ts:167

Returns the prototype of an object.

#### Parameters

##### o

`any`

The object that references the prototype.

#### Returns

`any`

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`getPrototypeOf`](ResClientTools.md#getprototypeof)

***

### hasAsyncFeature()

> `static` **hasAsyncFeature**(`feature`): `boolean`

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:859

Checks if any registered function has a specific asynchronous feature.

#### Parameters

##### feature

[`AsyncFeatureBits`](../enumerations/AsyncFeatureBits.md)

The async feature bit to check for.

#### Returns

`boolean`

`true` if the feature is present in any function, otherwise `false`.

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`hasAsyncFeature`](ResClientTools.md#hasasyncfeature-1)

***

### hasOwn()

> `static` **hasOwn**(`o`, `v`): `boolean`

Defined in: @isdk/ai-tools/node\_modules/.pnpm/typescript@5.7.3/node\_modules/typescript/lib/lib.es2022.object.d.ts:25

Determines whether an object has a property with the specified name.

#### Parameters

##### o

`object`

An object.

##### v

`PropertyKey`

A property name.

#### Returns

`boolean`

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`hasOwn`](ResClientTools.md#hasown)

***

### is()

> `static` **is**(`value1`, `value2`): `boolean`

Defined in: @isdk/ai-tools/node\_modules/.pnpm/typescript@5.7.3/node\_modules/typescript/lib/lib.es2015.core.d.ts:332

Returns true if the values are the same value, false otherwise.

#### Parameters

##### value1

`any`

The first value.

##### value2

`any`

The second value.

#### Returns

`boolean`

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`is`](ResClientTools.md#is)

***

### isExtensible()

> `static` **isExtensible**(`o`): `boolean`

Defined in: @isdk/ai-tools/node\_modules/.pnpm/typescript@5.7.3/node\_modules/typescript/lib/lib.es5.d.ts:258

Returns a value that indicates whether new properties can be added to an object.

#### Parameters

##### o

`any`

Object to test.

#### Returns

`boolean`

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`isExtensible`](ResClientTools.md#isextensible)

***

### isFrozen()

> `static` **isFrozen**(`o`): `boolean`

Defined in: @isdk/ai-tools/node\_modules/.pnpm/typescript@5.7.3/node\_modules/typescript/lib/lib.es5.d.ts:252

Returns true if existing property attributes and values cannot be modified in an object, and new properties cannot be added to the object.

#### Parameters

##### o

`any`

Object to test.

#### Returns

`boolean`

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`isFrozen`](ResClientTools.md#isfrozen)

***

### isolateRegistry()

> `static` **isolateRegistry**(`options?`): `void`

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:950

Isolates the current registry layer by branching off its parent using prototype shadowing.

This creates a new "scope" where:
1. New registrations are stored only in the local layer, supporting tool shadowing.
2. Parent tools remain accessible via the prototype chain (read-only) unless shadowed.
3. Reference counting is isolated, enabling clean per-layer lifecycle management.

#### Parameters

##### options?

[`ToolFuncRegistryIsolateOptions`](../interfaces/ToolFuncRegistryIsolateOptions.md)

Options to selectively isolate specific maps (items, aliases, refCounts).

#### Returns

`void`

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`isolateRegistry`](ResClientTools.md#isolateregistry)

***

### isSealed()

> `static` **isSealed**(`o`): `boolean`

Defined in: @isdk/ai-tools/node\_modules/.pnpm/typescript@5.7.3/node\_modules/typescript/lib/lib.es5.d.ts:246

Returns true if existing property attributes cannot be modified in an object and new properties cannot be added to the object.

#### Parameters

##### o

`any`

Object to test.

#### Returns

`boolean`

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`isSealed`](ResClientTools.md#issealed)

***

### keys()

#### Call Signature

> `static` **keys**(`o`): `string`[]

Defined in: @isdk/ai-tools/node\_modules/.pnpm/typescript@5.7.3/node\_modules/typescript/lib/lib.es5.d.ts:264

Returns the names of the enumerable string properties and methods of an object.

##### Parameters

###### o

`object`

Object that contains the properties and methods. This can be an object that you created or an existing Document Object Model (DOM) object.

##### Returns

`string`[]

##### Inherited from

[`ResClientTools`](ResClientTools.md).[`keys`](ResClientTools.md#keys)

#### Call Signature

> `static` **keys**(`o`): `string`[]

Defined in: @isdk/ai-tools/node\_modules/.pnpm/typescript@5.7.3/node\_modules/typescript/lib/lib.es2015.core.d.ts:325

Returns the names of the enumerable string properties and methods of an object.

##### Parameters

###### o

Object that contains the properties and methods. This can be an object that you created or an existing Document Object Model (DOM) object.

##### Returns

`string`[]

##### Inherited from

[`ResClientTools`](ResClientTools.md).[`keys`](ResClientTools.md#keys)

***

### list()

> `static` **list**(): [`Funcs`](../interfaces/Funcs.md)

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:835

Returns the complete map of all registered functions.

#### Returns

[`Funcs`](../interfaces/Funcs.md)

The map of `ToolFunc` instances.

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`list`](ResClientTools.md#list-1)

***

### loadFrom()

> `static` **loadFrom**(`items?`, `options?`): `Promise`\<[`Funcs`](../interfaces/Funcs.md)\>

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/browser.d.ts:87

Loads tool definitions from the remote server via the configured transport.
This method populates the local `ToolFunc` registry with `ClientTools` stubs.

#### Parameters

##### items?

[`Funcs`](../interfaces/Funcs.md)

Optional map of tool function metadata.

##### options?

`any`

Additional options for the discovery call (e.g., timeout, apiUrl, headers).
  类级 `fetchOptions`（如 `headers` 里的凭证）会作为默认值合并进来：发现端点是框架的内置 API，
  装了身份策略后它同样要过认证。

#### Returns

`Promise`\<[`Funcs`](../interfaces/Funcs.md)\>

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`loadFrom`](ResClientTools.md#loadfrom)

***

### loadFromSync()

> `static` **loadFromSync**(`items`, `apiUrl?`): `void`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/browser.d.ts:94

Synchronously loads tool definitions from a provided object, registering
each one as a `ClientTools` instance.

#### Parameters

##### items

[`Funcs`](../interfaces/Funcs.md)

A map of tool function metadata, typically from a server.

##### apiUrl?

`string`

The API URL to associate with these tools.

#### Returns

`void`

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`loadFromSync`](ResClientTools.md#loadfromsync)

***

### preventExtensions()

> `static` **preventExtensions**\<`T`\>(`o`): `T`

Defined in: @isdk/ai-tools/node\_modules/.pnpm/typescript@5.7.3/node\_modules/typescript/lib/lib.es5.d.ts:240

Prevents the addition of new properties to an object.

#### Type Parameters

##### T

`T`

#### Parameters

##### o

`T`

Object to make non-extensible.

#### Returns

`T`

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`preventExtensions`](ResClientTools.md#preventextensions)

***

### register()

#### Call Signature

> `static` **register**(`name`, `options`): `boolean` \| [`ToolFunc`](ToolFunc.md)

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:1052

Registers a `ToolFunc` instance into the registry.

This method supports multiple overloads and handles hierarchical registration,
alias collision protection, and automatic dependency registration with cycle detection.

### Hierarchical Behavior:
- In an isolated registry, items are stored locally, shadowing parent items with the same name.
- Alias consistency is enforced across the hierarchy: registering a colliding alias throws an error
  unless `allowOverride.alias` is explicitly granted.

### Circular Dependencies:
Automatically detects and manages circular dependency chains using an internal stack.
Reference counts are precisely managed (count=1 for back-edges) to prevent memory leaks
and enable clean group unregistration.

##### Parameters

###### name

`string`

The tool instance, function, or name to register.

###### options

[`RegisterOptions`](../interfaces/RegisterOptions.md)

Configuration or implementation for the tool.
  The internal cycle-detection stack (a `Set`) may also be carried as `_stack` — either in this
  options argument or in the first-arg config object (used by recursive dependency registration);
  it is consumed and removed during normalization, never reaching the instance.
  With the `(name, funcString, config)` form, an optional third `config` argument is accepted
  that provides params/metadata defaults for the function-expression string.

##### Returns

`boolean` \| [`ToolFunc`](ToolFunc.md)

The registered ToolFunc instance on success (creation, shadowing, or override),
or `false` if registration was ignored (e.g., ref-count increment only).

##### Example

```ts
// 1. Registering with explicit name and function
ToolFunc.register('add', { func: (a, b) => a + b });

// 2. Registering with shadowing permission in an isolated registry
MyPluginTools.register('calc', { func: () => 2, allowOverride: true });

// 3. Registering an existing ToolFunc instance
const tool = new ToolFunc({ name: 'my-tool', func: () => 'ok' });
ToolFunc.register(tool);

// 4. Registering from a function-expression string (compiled at registration time)
ToolFunc.register('add', '(a, b) => a + b');

// 5. Same, with an optional config object describing params and metadata
ToolFunc.register('add', '(a, b) => a + b', { params: [{ name: 'a' }, { name: 'b' }], description: 'Adds two numbers' });

// 6. Registering a named function expression without an explicit name
ToolFunc.register({ func: 'function greet(name) { return `Hi ${name}`; }' });
```

##### Throws

`Error` If name is missing, or if an alias collision occurs without permission.

##### Inherited from

[`ResClientTools`](ResClientTools.md).[`register`](ResClientTools.md#register-1)

#### Call Signature

> `static` **register**(`func`, `options`): `boolean` \| [`ToolFunc`](ToolFunc.md)

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:1053

Registers a `ToolFunc` instance into the registry.

This method supports multiple overloads and handles hierarchical registration,
alias collision protection, and automatic dependency registration with cycle detection.

### Hierarchical Behavior:
- In an isolated registry, items are stored locally, shadowing parent items with the same name.
- Alias consistency is enforced across the hierarchy: registering a colliding alias throws an error
  unless `allowOverride.alias` is explicitly granted.

### Circular Dependencies:
Automatically detects and manages circular dependency chains using an internal stack.
Reference counts are precisely managed (count=1 for back-edges) to prevent memory leaks
and enable clean group unregistration.

##### Parameters

###### func

`Function`

###### options

[`RegisterOptions`](../interfaces/RegisterOptions.md)

Configuration or implementation for the tool.
  The internal cycle-detection stack (a `Set`) may also be carried as `_stack` — either in this
  options argument or in the first-arg config object (used by recursive dependency registration);
  it is consumed and removed during normalization, never reaching the instance.
  With the `(name, funcString, config)` form, an optional third `config` argument is accepted
  that provides params/metadata defaults for the function-expression string.

##### Returns

`boolean` \| [`ToolFunc`](ToolFunc.md)

The registered ToolFunc instance on success (creation, shadowing, or override),
or `false` if registration was ignored (e.g., ref-count increment only).

##### Example

```ts
// 1. Registering with explicit name and function
ToolFunc.register('add', { func: (a, b) => a + b });

// 2. Registering with shadowing permission in an isolated registry
MyPluginTools.register('calc', { func: () => 2, allowOverride: true });

// 3. Registering an existing ToolFunc instance
const tool = new ToolFunc({ name: 'my-tool', func: () => 'ok' });
ToolFunc.register(tool);

// 4. Registering from a function-expression string (compiled at registration time)
ToolFunc.register('add', '(a, b) => a + b');

// 5. Same, with an optional config object describing params and metadata
ToolFunc.register('add', '(a, b) => a + b', { params: [{ name: 'a' }, { name: 'b' }], description: 'Adds two numbers' });

// 6. Registering a named function expression without an explicit name
ToolFunc.register({ func: 'function greet(name) { return `Hi ${name}`; }' });
```

##### Throws

`Error` If name is missing, or if an alias collision occurs without permission.

##### Inherited from

[`ResClientTools`](ResClientTools.md).[`register`](ResClientTools.md#register-1)

#### Call Signature

> `static` **register**(`name`, `func`, `options?`): `boolean` \| [`ToolFunc`](ToolFunc.md)

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:1054

Registers a `ToolFunc` instance into the registry.

This method supports multiple overloads and handles hierarchical registration,
alias collision protection, and automatic dependency registration with cycle detection.

### Hierarchical Behavior:
- In an isolated registry, items are stored locally, shadowing parent items with the same name.
- Alias consistency is enforced across the hierarchy: registering a colliding alias throws an error
  unless `allowOverride.alias` is explicitly granted.

### Circular Dependencies:
Automatically detects and manages circular dependency chains using an internal stack.
Reference counts are precisely managed (count=1 for back-edges) to prevent memory leaks
and enable clean group unregistration.

##### Parameters

###### name

`string`

The tool instance, function, or name to register.

###### func

`string`

###### options?

[`RegisterOptions`](../interfaces/RegisterOptions.md)

Configuration or implementation for the tool.
  The internal cycle-detection stack (a `Set`) may also be carried as `_stack` — either in this
  options argument or in the first-arg config object (used by recursive dependency registration);
  it is consumed and removed during normalization, never reaching the instance.
  With the `(name, funcString, config)` form, an optional third `config` argument is accepted
  that provides params/metadata defaults for the function-expression string.

##### Returns

`boolean` \| [`ToolFunc`](ToolFunc.md)

The registered ToolFunc instance on success (creation, shadowing, or override),
or `false` if registration was ignored (e.g., ref-count increment only).

##### Example

```ts
// 1. Registering with explicit name and function
ToolFunc.register('add', { func: (a, b) => a + b });

// 2. Registering with shadowing permission in an isolated registry
MyPluginTools.register('calc', { func: () => 2, allowOverride: true });

// 3. Registering an existing ToolFunc instance
const tool = new ToolFunc({ name: 'my-tool', func: () => 'ok' });
ToolFunc.register(tool);

// 4. Registering from a function-expression string (compiled at registration time)
ToolFunc.register('add', '(a, b) => a + b');

// 5. Same, with an optional config object describing params and metadata
ToolFunc.register('add', '(a, b) => a + b', { params: [{ name: 'a' }, { name: 'b' }], description: 'Adds two numbers' });

// 6. Registering a named function expression without an explicit name
ToolFunc.register({ func: 'function greet(name) { return `Hi ${name}`; }' });
```

##### Throws

`Error` If name is missing, or if an alias collision occurs without permission.

##### Inherited from

[`ResClientTools`](ResClientTools.md).[`register`](ResClientTools.md#register-1)

#### Call Signature

> `static` **register**(`name`, `options?`): `boolean` \| [`ToolFunc`](ToolFunc.md)

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:1055

Registers a `ToolFunc` instance into the registry.

This method supports multiple overloads and handles hierarchical registration,
alias collision protection, and automatic dependency registration with cycle detection.

### Hierarchical Behavior:
- In an isolated registry, items are stored locally, shadowing parent items with the same name.
- Alias consistency is enforced across the hierarchy: registering a colliding alias throws an error
  unless `allowOverride.alias` is explicitly granted.

### Circular Dependencies:
Automatically detects and manages circular dependency chains using an internal stack.
Reference counts are precisely managed (count=1 for back-edges) to prevent memory leaks
and enable clean group unregistration.

##### Parameters

###### name

`string` \| `Function` \| [`ToolFunc`](ToolFunc.md) \| [`RegisterOptions`](../interfaces/RegisterOptions.md)

The tool instance, function, or name to register.

###### options?

[`RegisterOptions`](../interfaces/RegisterOptions.md)

Configuration or implementation for the tool.
  The internal cycle-detection stack (a `Set`) may also be carried as `_stack` — either in this
  options argument or in the first-arg config object (used by recursive dependency registration);
  it is consumed and removed during normalization, never reaching the instance.
  With the `(name, funcString, config)` form, an optional third `config` argument is accepted
  that provides params/metadata defaults for the function-expression string.

##### Returns

`boolean` \| [`ToolFunc`](ToolFunc.md)

The registered ToolFunc instance on success (creation, shadowing, or override),
or `false` if registration was ignored (e.g., ref-count increment only).

##### Example

```ts
// 1. Registering with explicit name and function
ToolFunc.register('add', { func: (a, b) => a + b });

// 2. Registering with shadowing permission in an isolated registry
MyPluginTools.register('calc', { func: () => 2, allowOverride: true });

// 3. Registering an existing ToolFunc instance
const tool = new ToolFunc({ name: 'my-tool', func: () => 'ok' });
ToolFunc.register(tool);

// 4. Registering from a function-expression string (compiled at registration time)
ToolFunc.register('add', '(a, b) => a + b');

// 5. Same, with an optional config object describing params and metadata
ToolFunc.register('add', '(a, b) => a + b', { params: [{ name: 'a' }, { name: 'b' }], description: 'Adds two numbers' });

// 6. Registering a named function expression without an explicit name
ToolFunc.register({ func: 'function greet(name) { return `Hi ${name}`; }' });
```

##### Throws

`Error` If name is missing, or if an alias collision occurs without permission.

##### Inherited from

[`ResClientTools`](ResClientTools.md).[`register`](ResClientTools.md#register-1)

***

### run()

> `static` **run**(`name`, `params?`, `ctx?`): `any`

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:874

Asynchronously executes a registered function by name with named parameters.

Note: This method returns a `Promise` if the underlying function is asynchronous,
otherwise it may return the result synchronously.

#### Parameters

##### name

`string`

The name of the function to run.

##### params?

`any`

The parameters object for the function.

##### ctx?

[`ToolFuncContext`](../interfaces/ToolFuncContext.md)

The execution context.

#### Returns

`any`

A promise or the direct result of the function's execution.

#### Throws

`NotFoundError` If the function with the given name is not found.

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`run`](ResClientTools.md#run-1)

***

### runSync()

> `static` **runSync**(`name`, `params?`, `ctx?`): `any`

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:885

Synchronously executes a registered function by name with named parameters.

#### Parameters

##### name

`string`

The name of the function to run.

##### params?

`any`

The parameters object for the function.

##### ctx?

[`ToolFuncContext`](../interfaces/ToolFuncContext.md)

The execution context.

#### Returns

`any`

The result of the function's execution.

#### Throws

`NotFoundError` If the function with the given name is not found.

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`runSync`](ResClientTools.md#runsync-1)

***

### runWithPos()

> `static` **runWithPos**(`name`, ...`params`): `any`

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:908

Asynchronously executes a function using positional arguments.

Note: This method returns a `Promise` if the underlying function is asynchronous,
otherwise it may return the result synchronously.

#### Parameters

##### name

`string`

The name of the function to run.

##### params

...`any`[]

Positional arguments to pass to the function.

#### Returns

`any`

A promise or the direct result of the function's execution.

#### Throws

`NotFoundError` If the function with the given name is not found.

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`runWithPos`](ResClientTools.md#runwithpos-1)

***

### runWithPosSync()

> `static` **runWithPosSync**(`name`, ...`params`): `any`

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:918

Synchronously executes a function using positional arguments.

#### Parameters

##### name

`string`

The name of the function to run.

##### params

...`any`[]

Positional arguments to pass to the function.

#### Returns

`any`

The result of the function's execution.

#### Throws

`NotFoundError` If the function with the given name is not found.

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`runWithPosSync`](ResClientTools.md#runwithpossync-1)

***

### seal()

> `static` **seal**\<`T`\>(`o`): `T`

Defined in: @isdk/ai-tools/node\_modules/.pnpm/typescript@5.7.3/node\_modules/typescript/lib/lib.es5.d.ts:216

Prevents the modification of attributes of existing properties, and prevents the addition of new properties.

#### Type Parameters

##### T

`T`

#### Parameters

##### o

`T`

Object on which to lock the attributes.

#### Returns

`T`

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`seal`](ResClientTools.md#seal)

***

### setPrototypeOf()

> `static` **setPrototypeOf**(`o`, `proto`): `any`

Defined in: @isdk/ai-tools/node\_modules/.pnpm/typescript@5.7.3/node\_modules/typescript/lib/lib.es2015.core.d.ts:339

Sets the prototype of a specified object o to object proto or null. Returns the object o.

#### Parameters

##### o

`any`

The object to change its prototype.

##### proto

`object` \| `null`

The value of the new prototype or null.

#### Returns

`any`

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`setPrototypeOf`](ResClientTools.md#setprototypeof)

***

### setPubSubTransport()

> `static` **setPubSubTransport**(`t?`): `void`

Defined in: @isdk/ai-tools/packages/tool-event/dist/event-server-f\_i13ElV.d.ts:102

#### Parameters

##### t?

[`IPubSubClientTransport`](../interfaces/IPubSubClientTransport.md)

#### Returns

`void`

***

### ~~setTransport()~~

> `static` **setTransport**(`transport`): `void`

Defined in: @isdk/ai-tools/packages/tool-rpc/dist/browser.d.ts:72

Injects the client-side transport implementation.

#### Parameters

##### transport

[`IClientToolTransport`](../interfaces/IClientToolTransport.md)

The transport instance to use.

#### Returns

`void`

#### Deprecated

V2 按 `apiUrl` 寻址，不必再往工具类上注入 transport。现在怎么写：

  1）常规（只有地址）——transport 由 `RpcClientTransportManager` 按 scheme 自己建：
     `const Srv = MyClientTools.connect('http://localhost:3000/api')`（或直接 `MyClientTools.apiUrl = '…'`），
     再 `await Srv.loadFrom()`。自定义协议先 `RpcClientTransportManager.bindScheme('wechat', WechatClientTransport)`。

  2）已经自己构造好了一个 transport（mailbox 要 `clientAddress`、自定义协议要带选项）：
     `RpcClientTransportManager.instance.register(clientTransport)`，再 `MyClientTools.apiUrl = clientTransport.apiUrl`。

本方法就是上面第 2 组（`register(transport)` + 把 `transport.apiUrl` 写进类的 `apiUrl`），
只是它还会顺带调同样已废弃的 `transport.mount(Class)`（那个 mount 现在也只干一件事：把 apiUrl 写到类上）。
区别只在绑定方式：旧写法把一个 transport
全局绑到一个类上，多个后端就得互相覆盖；新写法里地址在类（或 `connect()` 出的子类）上，多个后端互不干扰。

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`setTransport`](ResClientTools.md#settransport)

***

### unregister()

> `static` **unregister**(`target`, `options?`): [`ToolFunc`](ToolFunc.md) \| `undefined`

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:1076

Unregisters a tool function implementation from the registry by its name, alias, or instance.

This method supports hierarchical unregistration. If a function's reference count
reaches zero, it is physically removed from the registry and its dependencies are released.

#### Parameters

##### target

`string` \| [`ToolFunc`](ToolFunc.md)

The name, alias, or implementation instance.

##### options?

`boolean` \| [`UnregisterOptions`](../interfaces/UnregisterOptions.md)

Unregistration options, or a boolean shorthand for `{ force: true }`.
  Recognized fields:
  - `force`: If true, removes the tool immediately, ignoring the reference count
    (default: `false`).
  - `decrement`: How many registration holds to release — `'once'` (default) or `'all'`.
  - `scope`: Hierarchical search scope —
    `'local'` (default) only removes a tool owned by the current registry layer;
    `'inherited'` searches up and removes the first match found in parents;
    `'all'` removes every occurrence in the whole prototype chain.

#### Returns

[`ToolFunc`](ToolFunc.md) \| `undefined`

The unregistered ToolFunc instance, or `undefined` if not found.

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`unregister`](ResClientTools.md#unregister-1)

***

### values()

#### Call Signature

> `static` **values**\<`T`\>(`o`): `T`[]

Defined in: @isdk/ai-tools/node\_modules/.pnpm/typescript@5.7.3/node\_modules/typescript/lib/lib.es2017.object.d.ts:24

Returns an array of values of the enumerable own properties of an object

##### Type Parameters

###### T

`T`

##### Parameters

###### o

\{\[`s`: `string`\]: `T`; \} \| `ArrayLike`\<`T`\>

Object that contains the properties and methods. This can be an object that you created or an existing Document Object Model (DOM) object.

##### Returns

`T`[]

##### Inherited from

[`ResClientTools`](ResClientTools.md).[`values`](ResClientTools.md#values)

#### Call Signature

> `static` **values**(`o`): `any`[]

Defined in: @isdk/ai-tools/node\_modules/.pnpm/typescript@5.7.3/node\_modules/typescript/lib/lib.es2017.object.d.ts:30

Returns an array of values of the enumerable own properties of an object

##### Parameters

###### o

Object that contains the properties and methods. This can be an object that you created or an existing Document Object Model (DOM) object.

##### Returns

`any`[]

##### Inherited from

[`ResClientTools`](ResClientTools.md).[`values`](ResClientTools.md#values)

***

### with()

> `static` **with**(`ctx`): *typeof* [`ToolFunc`](ToolFunc.md)

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:784

Returns a static proxy with the provided context.

#### Parameters

##### ctx

[`ToolFuncContext`](../interfaces/ToolFuncContext.md)

The context to use.

#### Returns

*typeof* [`ToolFunc`](ToolFunc.md)

A static proxy of ToolFunc class.

#### Inherited from

[`ResClientTools`](ResClientTools.md).[`with`](ResClientTools.md#with-1)
