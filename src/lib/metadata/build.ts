import type { Metadata } from "next";
import { defaultLocale, locales, ogLocales, type Locale } from "@/config/locales";
import { buildPath, isRouteAvailable, type RouteKey } from "@/config/routes";
import { absoluteUrl, siteConfig } from "@/config/site";
import type { AlternateEntry } from "@/lib/content/alternates";
import { feedPath, feedTitle } from "@/lib/content/feed";

type PageMetadataInput = {
  locale: Locale;
  /** Page title without the site suffix (the layout template adds it). */
  title: string;
  /** Use the title as-is, without the " · Syscall" template. */
  absoluteTitle?: boolean;
  description: string;
  /** Public paths of this page per locale. Only real versions belong here. */
  alternates: AlternateEntry;
  /** Key of the generated Open Graph image (see src/app/og). */
  ogImageKey?: string;
  type?: "website" | "article";
  noindex?: boolean;
};

export function buildMetadata(input: PageMetadataInput): Metadata {
  const path = input.alternates[input.locale] ?? buildPath(input.locale, "home");
  const languages: Record<string, string> = {};
  for (const locale of locales) {
    const localized = input.alternates[locale];
    if (localized) languages[locale] = absoluteUrl(localized);
  }
  const hasTranslations = Object.keys(languages).length > 1;
  if (hasTranslations && input.alternates[defaultLocale]) {
    languages["x-default"] = absoluteUrl(input.alternates[defaultLocale]!);
  }

  const image = input.ogImageKey
    ? [{ url: `/og/${input.locale}/${input.ogImageKey}`, width: 1200, height: 630, alt: input.title }]
    : undefined;

  return {
    title: input.absoluteTitle ? { absolute: input.title } : input.title,
    description: input.description,
    alternates: {
      canonical: absoluteUrl(path),
      languages: hasTranslations ? languages : undefined,
      // Lets browsers and feed readers discover the Nexora feed from any page.
      types: { "application/atom+xml": [{ url: absoluteUrl(feedPath(input.locale)), title: feedTitle }] },
    },
    openGraph: {
      type: input.type ?? "website",
      siteName: siteConfig.name,
      title: input.title,
      description: input.description,
      url: absoluteUrl(path),
      locale: ogLocales[input.locale],
      images: image,
    },
    twitter: {
      card: image ? "summary_large_image" : "summary",
      title: input.title,
      description: input.description,
      images: image?.map((item) => item.url),
    },
    robots: input.noindex ? { index: false, follow: false } : undefined,
  };
}

/** Alternates for a static section page, in the locales where it exists. */
export function sectionAlternates(route: RouteKey): AlternateEntry {
  return Object.fromEntries(
    locales.filter((locale) => isRouteAvailable(locale, route)).map((locale) => [locale, buildPath(locale, route)]),
  );
}
