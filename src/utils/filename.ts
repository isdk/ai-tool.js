/**
 * Pass-through re-export of the filename helpers provided by `@isdk/util`.
 *
 * @deprecated Import directly from `@isdk/util` instead:
 * ```ts
 * import { sanitizeFilename, isValidFilename } from '@isdk/util'
 * ```
 * This re-export only exists for backward compatibility and may be removed in a future release.
 */
export { extNameLevel, FilenameReservedRegex, getMultiLevelExtname, isValidFilename, isValidFilepath, sanitizeFilename, sanitizeFilepath, WindowsReservedNameRegex } from '@isdk/util';
/**
 * Pass-through re-export of `SanitizeFilenameOptions` provided by `@isdk/util`.
 *
 * @deprecated Import the type directly from `@isdk/util` instead:
 * ```ts
 * import type { SanitizeFilenameOptions } from '@isdk/util'
 * ```
 */
export type { SanitizeFilenameOptions } from '@isdk/util';
