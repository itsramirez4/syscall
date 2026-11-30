import { defaultLocale, isLocale, type Locale } from "./locales";

/**
 * Single source of truth for top-level sections and their public URL segment
 * in every locale. Internal folders under `src/app/[locale]` use the
 * default-locale (Spanish) segment.
 *
 * Adding a section = add an entry here + a folder in `src/app/[locale]`.
 */
export const routeSegments = {
  home: { es: "", en: "" },
  nexora: { es: "nexora", en: "nexora" },
  clases: { es: "clases", en: "classes" },
  videos: { es: "videos", en: "videos" },
  recursos: { es: "recursos", en: "resources" },
  tools: { es: "tools", en: "tools" },
  sobre: { es: "sobre-syscall", en: "about" },
} as const satisfies Record<string, Record<Locale, string>>;

export type RouteKey = keyof typeof routeSegments;

const routeKeys = Object.keys(routeSegments) as RouteKey[];

/**
 * Sections published only in some locales; the rest exist in every locale.
 * In English, Syscall is only Nexora (plus the home and about pages).
 */
const sectionLocales: Partial<Record<RouteKey, readonly Locale[]>> = {
  clases: ["es"],
  videos: ["es"],
  recursos: ["es"],
  tools: ["es"],
};

export function isRouteAvailable(locale: Locale, route: RouteKey): boolean {
  return sectionLocales[route]?.includes(locale) ?? true;
}

export function localePrefix(locale: Locale): string {
  return locale === defaultLocale ? "" : `/${locale}`;
}

/** Public path for a section (plus optional sub-segments, e.g. slugs). */
export function buildPath(locale: Locale, route: RouteKey, ...rest: string[]): string {
  const parts = [routeSegments[route][locale], ...rest]
    .filter((part) => part.length > 0)
    .map((part) => encodeURIComponent(part));
  const path = parts.length > 0 ? `/${parts.join("/")}` : "";
  return `${localePrefix(locale)}${path}` || "/";
}

function internalSegment(route: RouteKey): string {
  return routeSegments[route][defaultLocale];
}

export type ParsedPath = {
  locale: Locale;
  route: RouteKey | null;
  /** Segments after the section segment (slugs). */
  rest: string[];
};

/** Parse a public pathname (as shown in the browser). */
export function parsePublicPath(pathname: string): ParsedPath {
  const segments = pathname.split("/").filter(Boolean).map(safeDecode);
  let locale: Locale = defaultLocale;
  if (segments.length > 0 && isLocale(segments[0]) && segments[0] !== defaultLocale) {
    locale = segments.shift() as Locale;
  }
  if (segments.length === 0) return { locale, route: "home", rest: [] };
  const [first, ...rest] = segments;
  const route = routeKeys.find((key) => key !== "home" && routeSegments[key][locale] === first);
  return { locale, route: route ?? null, rest };
}

export type ProxyDecision =
  | { type: "redirect"; pathname: string }
  | { type: "rewrite"; pathname: string };

/**
 * Maps a public pathname to the internal `/[locale]/...` route, or to a
 * redirect towards the canonical public URL. Used by `src/proxy.ts`.
 */
export function resolveRequestPath(pathname: string): ProxyDecision {
  const segments = pathname.split("/").filter(Boolean);

  // The default locale never carries a prefix: /es/nexora → /nexora
  if (segments[0] === defaultLocale) {
    const target = `/${segments.slice(1).join("/")}`;
    return { type: "redirect", pathname: target };
  }

  let locale: Locale = defaultLocale;
  if (segments.length > 0 && isLocale(segments[0])) {
    locale = segments.shift() as Locale;
  }

  if (segments.length > 0) {
    const first = safeDecode(segments[0]);
    const publicMatch = routeKeys.find(
      (key) => key !== "home" && routeSegments[key][locale] === first,
    );
    if (publicMatch) {
      segments[0] = internalSegment(publicMatch);
    } else if (locale !== defaultLocale) {
      // /en/clases → /en/classes (internal segment used with a foreign locale)
      const internalMatch = routeKeys.find(
        (key) => key !== "home" && internalSegment(key) === first,
      );
      if (internalMatch) {
        const target = [localePrefix(locale), routeSegments[internalMatch][locale], ...segments.slice(1)]
          .join("/")
          .replace(/\/+/g, "/");
        return { type: "redirect", pathname: target };
      }
    }
  }

  return { type: "rewrite", pathname: `/${[locale, ...segments].join("/")}` };
}

function safeDecode(segment: string): string {
  try {
    return decodeURIComponent(segment);
  } catch {
    return segment;
  }
}

