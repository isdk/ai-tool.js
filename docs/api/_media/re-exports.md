# Pass-through Re-exports

`@isdk/ai-tool` re-exports a number of APIs that it does not implement itself — they come straight from
its own dependencies. These re-exports exist only for historical convenience. They are documented as
`@deprecated`, and **may be removed in a future release**.

If you use one of them, import it from the package that actually provides it.

## Why import from the source package

- **No accidental coupling to this package's version.** A re-export only exists as long as
  `@isdk/ai-tool` decides to keep it; the source package's own API is the stable contract.
- **One less indirection for tooling.** Bundlers and type checkers resolve the real module, and the
  dependency is explicit in your own `package.json`.
- **Smaller install surface.** You can depend on `@isdk/util` or `date-fns` alone instead of pulling in
  the whole AI tool stack.

```typescript
// Deprecated: forwarded by @isdk/ai-tool
import { CommonError, sanitizeFilename, sleep } from '@isdk/ai-tool'

// Preferred: import from the package that defines them
import { CommonError } from '@isdk/common-error'
import { sanitizeFilename, sleep } from '@isdk/util'
```

## Deprecated pass-through re-exports

Names in *italics* are types. Names followed by `→` are renamed by this package; the arrow shows the
original name in the source package.

### `@isdk/util`

| Re-exported by | Names |
| --- | --- |
| `src/utils/wait.ts` | `sleep`, `yieldExec` |
| `src/utils/filename.ts` | `extNameLevel`, `getMultiLevelExtname`, `isValidFilename`, `isValidFilepath`, `sanitizeFilename`, `sanitizeFilepath`, `FilenameReservedRegex`, `WindowsReservedNameRegex`, *`SanitizeFilenameOptions`* |
| `src/utils/config.ts` | `ConfigFile`, `registerYamlTag`, `parseYaml`, `stringifyYaml` |
| `src/utils/async-semaphore.ts` | `BinarySemaphore`, `Semaphore`, `RateLimit`, `DefaultAsyncSemaphoreCapacity`, *`SemaphoreOptions`*, *`BinarySemaphoreOptions`*, *`BinarySemaphoreAcquireOptions`*, *`BinarySemaphoreReleaseOptions`*, *`SemaphoreIsReadyFuncType`*, *`SemaphoreTaskItem`* |
| `src/utils/async-signal-gate.ts` | `SignalGate` |
| `src/utils/intset.ts` | `IntSet` |
| `src/utils/deque.ts` | `Deque` |
| `src/utils/find-port.ts` | `findPort` |
| `src/utils/index.ts` | `extractCodeBlock` |

### `@isdk/common-error`

| Re-exported by | Names |
| --- | --- |
| `src/utils/base-error.ts` | `BaseError`, `CommonError`, `AbortError`, `AlreadyExistsError`, `NotFoundError`, `NotImplementationError`, `createError`, `throwError`, `ErrorCode`, `AbortErrorCode`, `AlreadyExistsErrorCode`, `InternalErrorCode`, `NotFoundErrorCode`, `NotImplementedErrorCode` |

### `@isdk/hash`

| Re-exported by | Names |
| --- | --- |
| `src/utils/hash/index.ts` | `hash`, `hashObject`, `hashStream`, `xxhash`, `xxhash32`, `xxhash64`, `xxhashAsStr`, `uuid`, `base32768`, `HashAlgorithm`, *`HashAlgoParams`*, *`UUIDVersions`* |

### `@isdk/template-engines`

| Re-exported by | Names |
| --- | --- |
| `src/utils/prompt/prompt-template.ts` | `PromptTemplate` → `StringTemplate`, `EnvPromptTemplate` → `EnvStringTemplate`, `FStringPromptTemplate` → `FStringTemplate`, `GolangPromptTemplate` → `GolangStringTemplate`, `PromptTemplateOptions` → *`StringTemplateOptions`*, `expandEnv`, `expandObjEnv`, `defaultTemplateFormat`, `getEnvVairables`, `createHfValueFunc`, `StringTemplateFinalValue`, `isStringTemplateFormatable`, `pickStringTemplateData` |

### Third-party packages

| Source package | Re-exported by | Names |
| --- | --- | --- |
| `date-fns` | `src/utils/to-datetime.ts` | `addDate` → `add`, `formatISO`, `parseISO`, `toDate`, `parseDateFormat` → `parse` |
| `json-canonicalize` | `src/utils/index.ts` | `canonicalize` |
| `mime-type/with-db` | `src/utils/config.ts` | `mimeType` |
| `util-ex` | `src/utils/index.ts` | `toRegExp` |
| `custom-ability` | `src/utils/index.ts` | `createAbilityInjector` |
| `eventsource-parser` | `src/utils/stream/EventSourceParserStream.ts` | `ParseError`, *`ErrorType`*, *`EventSourceMessage`* |
| `eventsource-parser/stream` | `src/utils/stream/EventSourceParserStream.ts` | `EventSourceParserStream`, *`StreamOptions`* |

## Soft-deprecated: the three tool packages

`src/index.ts` and `src/funcs/index.ts` star-re-export the API of three sibling packages:

```typescript
export * from '@isdk/tool-func'   // ToolFunc, ServerTools, ClientTools, …
export * from '@isdk/tool-rpc'    // RpcMethodsServerTool, ResServerTools, HttpServerToolTransport, …
export * from '@isdk/tool-event'  // EventServer, EventClient, event, backendEventable, …
```

These are **soft-deprecated**. They stay in place and keep working — existing code that imports them
from `@isdk/ai-tool` is unaffected — but they are no longer the recommended entry point. New code should
depend on the package that defines the class:

```typescript
import { ToolFunc, ServerTools, ClientTools } from '@isdk/tool-func'
import { RpcMethodsServerTool, ResServerTools } from '@isdk/tool-rpc'
import { EventServer, EventClient, event, backendEventable } from '@isdk/tool-event'
```

The examples in the README still use the umbrella `@isdk/ai-tool` imports for brevity; read them as
imports from the package above.

## What is *not* deprecated

Everything implemented by this package itself:

- the utilities under `src/utils` — LLM tokenizers and `countLLMTokens`, `splitSentence` /
  `splitParagraph` / `splitWords`, `truncateToTokenLimit` / `readTextFileChunks`, the command parser
  (`parseCommand`, `parseObjectArguments`), the `PromptTemplate` subclasses such as
  `FewShotPromptTemplate`, the config helpers (`getConfigFileNames`, `getConfigs`, `saveConfigFile`),
  the stream helpers, `calcPerplexity`, `mergeWithConcat`;
- the `@isdk/ai-tool/funcs` entry's own API: `registerCoreTools`, `createLRUCache`, `lrucache`,
  `_lrucache` — and the `secondary-cache` classes they hand back, `LRUCache` and `SecondaryCache`
  (= `Cache`). They are exported from here on purpose: the helpers return those instances, so the type
  should be reachable from the same entry point. **This is conditional** — once the LRU-cache tool is
  extracted into its own package, both re-exports become plain pass-throughs and will move to the
  deprecated list.

## About the `@deprecated` tags

In the generated API reference (`docs/api`, built by `pnpm run doc:md`) every affected entry is flagged:
its heading is struck through (for example `# ~~Function: findPort()~~`, and `~~parseDateFormat~~` in the
globals index). Where TypeDoc attaches this package's comment, the note is rendered under a **Deprecated**
heading; where it instead documents the original declaration from the source package, that package's own
comment is shown and the note is not repeated — the deprecation flag still propagates either way.

For the three `export * from '@isdk/tool-*'` statements the tag is a **source-level note only**: neither
TypeScript nor TypeDoc reads JSDoc attached to a star re-export, so no entry in the generated API
reference is marked. That guidance lives in this guide and in the `@packageDocumentation` block of
`src/index.ts`, which TypeDoc renders on the API index page.

The tags do **not** currently produce a strikethrough in your editor at the call site: TypeScript does not
read JSDoc attached to an `export { X } from 'lib'` statement, so the tag is dropped when the symbol is
resolved through the re-export. Making the hint editor-visible would require rewriting each re-export as
a local alias binding (`import { X as _X } from 'lib'; export const X = _X`), which adds a runtime
binding; that trade-off has deliberately not been taken.

## Related deprecations defined in this package

- `wait` — an alias of `sleep`, deprecated in favour of `sleep` itself. It is not a pass-through
  re-export, but it is being phased out at the same time.
- `Deque` (`src/utils/deque.ts`) and the `eventsource-parser` names (`src/utils/stream/EventSourceParserStream.ts`)
  are pass-through re-exports that are **not reachable from the package entry point** today — neither file
  is included in `src/utils/index.ts`, so they have no page in the generated API reference. They are listed
  above for completeness.
- `EventSourceParserStream` used to be a copy of the upstream class, kept "to avoid issues with the commonjs
  build". `eventsource-parser` v3 ships `eventsource-parser/stream` with both `import` and `require`
  conditions, so the file is now a plain re-export of the dependency: there is a single class identity and
  upstream fixes are picked up automatically. Prefer importing from `eventsource-parser/stream` directly.
