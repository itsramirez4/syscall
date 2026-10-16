import { locales, type Locale } from "@/config/locales";
import { ContentValidationError } from "./schema";

type Translatable = {
  id: string;
  translations: Partial<Record<Locale, { slug: string }>>;
};

/** Fails fast if two entries share an id, or a slug within the same locale. */
export function assertUniqueEntries(label: string, entries: readonly Translatable[]): void {
  const problems: string[] = [];
  const ids = new Set<string>();
  for (const entry of entries) {
    if (ids.has(entry.id)) problems.push(`id duplicado «${entry.id}»`);
    ids.add(entry.id);
  }
  for (const locale of locales) {
    const slugs = new Set<string>();
    for (const entry of entries) {
      const slug = entry.translations[locale]?.slug;
      if (!slug) continue;
      if (slugs.has(slug)) problems.push(`slug duplicado «${slug}» en «${locale}»`);
      slugs.add(slug);
    }
  }
  if (problems.length > 0) {
    throw new ContentValidationError(label, problems.map((problem) => `✖ ${problem}`).join("\n"));
  }
}

/** Rough reading time: ~200 words per minute, minimum 1. */
export function estimateMinutes(texts: readonly string[]): number {
  const words = texts.join(" ").split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}
