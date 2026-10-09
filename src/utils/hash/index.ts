/**
 * Pass-through re-export of the hashing API provided by `@isdk/hash`.
 *
 * @deprecated Import directly from `@isdk/hash` instead:
 * ```ts
 * import { hash, xxhash, uuid } from '@isdk/hash'
 * ```
 * This re-export only exists for backward compatibility and may be removed in a future release.
 */
export {type HashAlgoParams, HashAlgorithm, type UUIDVersions, base32768, hash, hashObject, hashStream, uuid, xxhash, xxhash32, xxhash64, xxhashAsStr} from '@isdk/hash'

