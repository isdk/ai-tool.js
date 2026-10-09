/**
 * Pass-through re-export of the semaphore option types provided by `@isdk/util`.
 *
 * @deprecated Import the types directly from `@isdk/util` instead:
 * ```ts
 * import type { SemaphoreOptions, BinarySemaphoreOptions } from '@isdk/util'
 * ```
 */
export type { SemaphoreIsReadyFuncType, BinarySemaphoreOptions, BinarySemaphoreAcquireOptions, BinarySemaphoreReleaseOptions, SemaphoreOptions, SemaphoreTaskItem } from '@isdk/util'
/**
 * Pass-through re-export of the concurrency primitives provided by `@isdk/util`.
 *
 * @deprecated Import directly from `@isdk/util` instead:
 * ```ts
 * import { BinarySemaphore, Semaphore, RateLimit } from '@isdk/util'
 * ```
 * This re-export only exists for backward compatibility and may be removed in a future release.
 */
export {
  DefaultAsyncSemaphoreCapacity,
  BinarySemaphore, Semaphore,
  RateLimit,
} from '@isdk/util'
