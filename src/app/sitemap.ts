import type { MetadataRoute } from "next";
import { locales, type Locale } from "@/config/locales";
import { mainNavigation } from "@/config/navigation";
import { buildPath, isRouteAvailable } from "@/config/routes";
import { absoluteUrl } from "@/config/site";
import { sheetPath } from "@/features/tools/red/CheatSheetPage";
import { topics } from "@/features/tools/preguntas/questions";
import { cheatSheets } from "@/features/tools/red/cheatsheets";
import { portPagePath } from "@/features/tools/red/portPages";
import { ports } from "@/features/tools/red/ports";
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
    // One page per port of the list (its main number; the rest of a range redirects).
    ...locales
      .filter((locale) => isRouteAvailable(locale, "tools"))
      .flatMap((locale) => ports.map((port): AlternateEntry => ({ [locale]: portPagePath(locale, port) }))),
    ...locales
      .filter((locale) => isRouteAvailable(locale, "tools"))
      .flatMap((locale) => cheatSheets.map((sheet): AlternateEntry => ({ [locale]: sheetPath(locale, sheet) }))),
    ...locales
      .filter((locale) => isRouteAvailable(locale, "tools"))
      .flatMap((locale) => topics.map((topic): AlternateEntry => ({ [locale]: buildPath(locale, "tools", "preguntas", topic.slug) }))),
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
