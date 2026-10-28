import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/**
 * False on the server and in the first client render, true once React has
 * hydrated. Interactive components render their static, no-JavaScript version
 * until then, so the server HTML and the first client render always match.
 */
export function useHydrated(): boolean {
  return useSyncExternalStore(subscribe, () => true, () => false);
}
