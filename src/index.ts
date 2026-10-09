/**
 * @packageDocumentation
 *
 * `@isdk/ai-tool` also forwards the API of `@isdk/tool-func`, `@isdk/tool-rpc` and `@isdk/tool-event`
 * (the `ToolFunc` / `ServerTools` / `ClientTools` hierarchy, the RPC tools and the event system).
 * Those re-exports are **soft-deprecated**: they are kept and keep working, but new code should import
 * from the package that defines them — `@isdk/tool-func`, `@isdk/tool-rpc`, `@isdk/tool-event`.
 * See the [Pass-through Re-exports guide](https://github.com/isdk/ai-tool.js/blob/main/docs/re-exports.md).
 */

/**
 * The tool classes are forwarded from `@isdk/tool-func` for historical convenience.
 *
 * @deprecated Soft deprecation: these re-exports are kept and keep working, but new code should
 * import from the package that defines them:
 * ```ts
 * import { ToolFunc, ServerTools, ClientTools } from '@isdk/tool-func'
 * ```
 */
export * from '@isdk/tool-func'
/**
 * The RPC tool classes are forwarded from `@isdk/tool-rpc` for historical convenience.
 *
 * @deprecated Soft deprecation: these re-exports are kept and keep working, but new code should
 * import from the package that defines them:
 * ```ts
 * import { RpcMethodsServerTool, ResServerTools, HttpServerToolTransport } from '@isdk/tool-rpc'
 * ```
 */
export * from '@isdk/tool-rpc'
/**
 * The event system is forwarded from `@isdk/tool-event` for historical convenience.
 *
 * @deprecated Soft deprecation: these re-exports are kept and keep working, but new code should
 * import from the package that defines them:
 * ```ts
 * import { EventServer, EventClient, event, backendEventable } from '@isdk/tool-event'
 * ```
 */
export * from '@isdk/tool-event'
export * from './utils'
export * from './funcs'
