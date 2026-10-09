/**
 * Pass-through re-export of the error API provided by `@isdk/common-error`.
 *
 * @deprecated Import directly from `@isdk/common-error` instead:
 * ```ts
 * import { CommonError, NotFoundError, ErrorCode } from '@isdk/common-error'
 * ```
 * This re-export only exists for backward compatibility and may be removed in a future release.
 */
export {AbortError, AbortErrorCode, AlreadyExistsError, AlreadyExistsErrorCode, BaseError, CommonError, createError, ErrorCode, InternalErrorCode, NotFoundErrorCode, NotFoundError, NotImplementedErrorCode, NotImplementationError, throwError} from '@isdk/common-error'
