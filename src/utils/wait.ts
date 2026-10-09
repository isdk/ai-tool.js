import { sleep } from '@isdk/util'

/**
 * Pass-through re-export of `sleep` and `yieldExec` provided by `@isdk/util`.
 *
 * @deprecated Import directly from `@isdk/util` instead:
 * ```ts
 * import { sleep, yieldExec } from '@isdk/util'
 * ```
 * This re-export only exists for backward compatibility and may be removed in a future release.
 */
export { sleep, yieldExec } from '@isdk/util'
/**
 * @alias sleep
 * @deprecated Use {@link sleep} for clearer intent
 *
 * Legacy alias maintained for backward compatibility.
 * Prefer the more explicit `sleep` naming in new code.
 */
export const wait = sleep
