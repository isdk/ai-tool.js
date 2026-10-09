import { event } from "@isdk/tool-event";
import { lrucache } from "./lrucache";

/**
 * The event system is forwarded from `@isdk/tool-event` for historical convenience.
 *
 * @deprecated Soft deprecation: this re-export is kept and keeps working, but new code should
 * import from the package that defines it:
 * ```ts
 * import { EventServer, EventClient, event, backendEventable } from '@isdk/tool-event'
 * ```
 */
export * from '@isdk/tool-event';
export * from './lrucache';

export function registerCoreTools() {
  event.register();
  lrucache.register();
}
