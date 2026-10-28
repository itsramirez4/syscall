import { notFound } from "next/navigation";
import { isLocale, locales, type Locale } from "@/config/locales";
import { isRouteAvailable, type RouteKey } from "@/config/routes";

/** Validates the `[locale]` route param; unknown values render the 404 page. */
export function resolveLocale(value: string): Locale {
  if (!isLocale(value)) notFound();
  return value;
}

/** Like `resolveLocale`, but sections not published in that locale also render the 404 page. */
export function resolveSectionLocale(value: string, route: RouteKey): Locale {
  const locale = resolveLocale(value);
  if (!isRouteAvailable(locale, route)) notFound();
  return locale;
}

export function localeStaticParams() {
  return locales.map((locale) => ({ locale }));
}
