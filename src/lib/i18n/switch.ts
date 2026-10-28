import type { Locale } from "@/config/locales";
import { buildPath, isRouteAvailable, parsePublicPath } from "@/config/routes";
import type { AlternateEntry } from "@/lib/content/alternates";

/**
 * Computes where the language switcher should send the user so they stay on
 * the equivalent page. Never returns a path that does not exist: content
 * missing in the target locale falls back to its section index, and a
 * section missing in the target locale falls back to the home page.
 */
export function getSwitchTarget(pathname: string, target: Locale, table: readonly AlternateEntry[]): string {
  const normalized = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  const parsed = parsePublicPath(normalized);

  if (parsed.rest.length > 0) {
    const entry = table.find((item) => item[parsed.locale] === normalized);
    if (entry?.[target]) return entry[target]!;
  }

  const route = parsed.route ?? "home";
  return buildPath(target, isRouteAvailable(target, route) ? route : "home");
}
