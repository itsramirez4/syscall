import type { RouteKey } from "./routes";

/** Global navigation, in display order. Labels live in the dictionaries (`nav.*`). */
export const mainNavigation = [
  "home",
  "nexora",
  "clases",
  "videos",
  "recursos",
  "sobre",
] as const satisfies readonly RouteKey[];
