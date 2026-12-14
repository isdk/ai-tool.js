[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / RegisterOptions

# Interface: RegisterOptions

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:525

Options for registering a tool function.

## Extends

- [`FuncItem`](FuncItem.md)

## Properties

### alias?

> `optional` **alias?**: `string` \| `string`[]

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:446

Optional aliases for the function name.

#### Inherited from

[`FuncItem`](FuncItem.md).[`alias`](FuncItem.md#alias)

***

### allowOverride?

> `optional` **allowOverride?**: `boolean` \| \{ `alias?`: `boolean`; `name?`: `boolean`; \}

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:534

Optional override behavior:
- `true`: Allows overwriting an existing function with the same name.
- `{ name: true }`: Same as `true`.
- `{ alias: true }`: Allows stealing existing aliases from other functions.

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

[`FuncItem`](FuncItem.md).[`asyncFeatures`](FuncItem.md#asyncfeatures)

***

### depends?

> `optional` **depends?**: `object`

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:489

A map of dependencies this function has on other tool functions.
Declaring dependencies ensures that they are automatically registered when this function is registered.
This is crucial for building modular functions that rely on each other without needing to manage registration order manually.

#### Index Signature

\[`name`: `string`\]: [`ToolFunc`](../classes/ToolFunc.md)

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

[`FuncItem`](FuncItem.md).[`depends`](FuncItem.md#depends)

***

### description?

> `optional` **description?**: `string`

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:497

A detailed description of what the function does.

#### Inherited from

[`FuncItem`](FuncItem.md).[`description`](FuncItem.md#description)

***

### func?

> `optional` **func?**: `string` \| [`TFunc`](../type-aliases/TFunc.md)

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:518

The implementation of the tool function.
Can be a real function, or a function-expression string (e.g. `'(a, b) => a + b'`)
that will be compiled at construction time.

#### Inherited from

[`FuncItem`](FuncItem.md).[`func`](FuncItem.md#func)

***

### isApi?

> `optional` **isApi?**: `boolean`

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:433

If true, indicates that this function should be treated as a server-side API.

#### Inherited from

[`FuncItem`](FuncItem.md).[`isApi`](FuncItem.md#isapi)

***

### name?

> `optional` **name?**: `string`

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:250

The unique name of the function.

#### Inherited from

[`FuncItem`](FuncItem.md).[`name`](FuncItem.md#name)

***

### params?

> `optional` **params?**: [`FuncParams`](FuncParams.md) \| [`FuncParam`](FuncParam.md)[]

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:256

Parameter definitions, which can be an object mapping names to definitions or an array for positional parameters.

#### Inherited from

[`FuncItem`](FuncItem.md).[`params`](FuncItem.md#params)

***

### result?

> `optional` **result?**: `string` \| `Record`\<`string`, `any`\>

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:262

The expected return type of the function, described as a string or a JSON schema object.

#### Inherited from

[`FuncItem`](FuncItem.md).[`result`](FuncItem.md#result)

***

### scope?

> `optional` **scope?**: `any`

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:291

The execution scope or context for the function: a **plain object** whose keys become the free
variables of the func. Pass the runtime context *under a key* of it — `scope.ctx`, typically —
rather than as the scope itself: only the scope's own enumerable string keys can bind, so a
class instance as the scope loses its prototype getters, its non-enumerable keys and its
Symbol keys (reported once, but the tool then runs locally and not after it is exported).

[BaseFuncItem.scopeBind](BaseFuncItem.md#scopebind) decides when the scope is read:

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

A [BaseFuncItem.setup](BaseFuncItem.md#setup) hook may provide the scope too: it is applied *before* the func is
compiled (see the lifecycle ability).

#### Inherited from

[`FuncItem`](FuncItem.md).[`scope`](FuncItem.md#scope)

***

### scopeBind?

> `optional` **scopeBind?**: [`ScopeBind`](../type-aliases/ScopeBind.md)

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:308

How the declared [BaseFuncItem.scope](BaseFuncItem.md#scope) reaches the func.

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

[`FuncItem`](FuncItem.md).[`scopeBind`](FuncItem.md#scopebind)

***

### stream?

> `optional` **stream?**: `boolean`

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:440

If true, indicates that the function has the *capability* to stream its output.
Whether a specific call is streamed is determined by a `stream` property in the runtime parameters.

#### Inherited from

[`FuncItem`](FuncItem.md).[`stream`](FuncItem.md#stream)

***

### tags?

> `optional` **tags?**: `string` \| `string`[]

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:314

Tags for grouping or filtering functions.

#### Inherited from

[`FuncItem`](FuncItem.md).[`tags`](FuncItem.md#tags)

***

### title?

> `optional` **title?**: `string`

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:503

A concise, human-readable title for the function, often used in UI or by AI.

#### Inherited from

[`FuncItem`](FuncItem.md).[`title`](FuncItem.md#title)

## Methods

### cleanup()?

> `optional` **cleanup**(`this`): `void` \| `Promise`\<`void`\>

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:427

A lifecycle hook called once at the **end of every call**, releasing whatever *that call*
acquired. It is the call-scoped twin of [BaseFuncItem.dispose](BaseFuncItem.md#dispose): while `dispose` is tied to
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

NOTE: like [BaseFuncItem.setup](BaseFuncItem.md#setup) and [BaseFuncItem.dispose](BaseFuncItem.md#dispose), this hook is only invoked
by the `makeToolFuncLifecycle` ability. Install it once, on the registry class you actually use:
`const Tools = makeToolFuncLifecycle(ToolFunc)`.

#### Parameters

##### this

[`ToolFunc`](../classes/ToolFunc.md)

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

[`FuncItem`](FuncItem.md).[`cleanup`](FuncItem.md#cleanup)

***

### dispose()?

> `optional` **dispose**(`this`): `void` \| `Promise`\<`void`\>

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:388

A lifecycle hook called once when the `ToolFunc` instance is **removed from the registry**,
i.e. when the reference count drops to zero or when `unregister` is forced. It is the exact
inverse of [BaseFuncItem.setup](BaseFuncItem.md#setup): releasing whatever `setup` acquired (connections,
logins, timers, subscriptions...).

The hook may return a `Promise`. Because the synchronous `unregister()` cannot await it, the
returned promise is tracked and its rejection is logged rather than thrown. Use
`unregisterAsync()` to await the teardown and observe the real error.

After a successful `dispose`, the instance is re-armed: registering it again re-runs `setup`.

NOTE: like [BaseFuncItem.setup](BaseFuncItem.md#setup), this hook is only invoked by the `makeToolFuncLifecycle`
ability. Install it once, on the registry class you actually use:
`const Tools = makeToolFuncLifecycle(ToolFunc)`.

#### Parameters

##### this

[`ToolFunc`](../classes/ToolFunc.md)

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

[`FuncItem`](FuncItem.md).[`dispose`](FuncItem.md#dispose)

***

### setup()?

> `optional` **setup**(`this`, `options?`): `void` \| `Promise`\<`void`\>

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:356

A lifecycle hook called once when the `ToolFunc` instance is **registered**, and again after
it has been `dispose`d and re-registered. It is the exact inverse of [BaseFuncItem.dispose](BaseFuncItem.md#dispose).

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
[BaseFuncItem.scope](BaseFuncItem.md#scope)).

#### Parameters

##### this

[`ToolFunc`](../classes/ToolFunc.md)

The `ToolFunc` instance the hook is bound to.

##### options?

[`FuncItem`](FuncItem.md)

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

[`FuncItem`](FuncItem.md).[`setup`](FuncItem.md#setup)
