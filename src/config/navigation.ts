import type { Locale } from "./locales";
import { isRouteAvailable, type RouteKey } from "./routes";

/** Global navigation, in display order. Labels live in the dictionaries (`nav.*`). */
export const mainNavigation = [
  "home",
  "nexora",
  "clases",
  "videos",
  "recursos",
  "tools",
  "sobre",
] as const satisfies readonly RouteKey[];

/** Global navigation without the sections that do not exist in this locale. */
export function navigationFor(locale: Locale): RouteKey[] {
  return mainNavigation.filter((route) => isRouteAvailable(locale, route));
}
