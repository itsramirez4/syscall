import type { MetadataRoute } from "next";
import { locales, type Locale } from "@/config/locales";
import { mainNavigation } from "@/config/navigation";
import { buildPath, isRouteAvailable } from "@/config/routes";
import { absoluteUrl } from "@/config/site";
import { getAlternateTable, type AlternateEntry } from "@/lib/content/alternates";

/**
 * Only public pages: static sections + published content. Drafts are never
 * listed, even when preview mode is enabled (preview = false below).
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const entries: AlternateEntry[] = [
    ...mainNavigation.map((route) =>
      Object.fromEntries(
        locales.filter((locale) => isRouteAvailable(locale, route)).map((locale) => [locale, buildPath(locale, route)]),
      ) as AlternateEntry,
    ),
    ...getAlternateTable(false),
  ];

  return entries.flatMap((entry) => {
    const available = locales.filter((locale): locale is Locale => Boolean(entry[locale]));
    const languages =
      available.length > 1
        ? Object.fromEntries(available.map((locale) => [locale, absoluteUrl(entry[locale]!)]))
        : undefined;
    return available.map((locale) => ({
      url: absoluteUrl(entry[locale]!),
      alternates: languages ? { languages } : undefined,
    }));
  });
}
