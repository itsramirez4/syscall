import type { Locale } from "@/config/locales";
import { buildPath, localePrefix } from "@/config/routes";
import { absoluteUrl, siteConfig } from "@/config/site";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { storyPath, type StoryEntry } from "./nexora";

export const feedTitle = `Nexora · ${siteConfig.name}`;

/** Public path of the Nexora Atom feed: /feed.xml, /en/feed.xml. Routed by src/proxy.ts. */
export function feedPath(locale: Locale): string {
  return `${localePrefix(locale)}/feed.xml`;
}

/**
 * Atom 1.0 feed of the given stories, newest `updatedAt` first (ties keep
 * catalog order). Entries carry the description only: the stories are
 * interactive, so readers are sent to the page.
 */
export function buildNexoraFeed(locale: Locale, entries: readonly StoryEntry[], dict: Dictionary): string {
  const sorted = [...entries].sort((a, b) => date(b).localeCompare(date(a)));
  const updated = sorted.length > 0 ? date(sorted[0]) : new Date().toISOString().slice(0, 10);
  const self = absoluteUrl(feedPath(locale));

  const items = sorted.map((entry) => {
    const url = absoluteUrl(storyPath(locale, entry.translation));
    return `  <entry>
    <id>${escapeXml(url)}</id>
    <title>${escapeXml(entry.translation.title)}</title>
    <link rel="alternate" type="text/html" href="${escapeXml(url)}"/>
    <updated>${timestamp(date(entry))}</updated>
    <category term="${entry.story.category}" label="${escapeXml(dict.categories[entry.story.category])}"/>
    <summary>${escapeXml(entry.translation.description)}</summary>
  </entry>`;
  });

  return `<?xml version="1.0" encoding="utf-8"?>
<feed xmlns="http://www.w3.org/2005/Atom" xml:lang="${locale}">
  <id>${escapeXml(self)}</id>
  <title>${escapeXml(feedTitle)}</title>
  <subtitle>${escapeXml(dict.nexora.metaDescription)}</subtitle>
  <link rel="self" type="application/atom+xml" href="${escapeXml(self)}"/>
  <link rel="alternate" type="text/html" href="${escapeXml(absoluteUrl(buildPath(locale, "nexora")))}"/>
  <updated>${timestamp(updated)}</updated>
  <author>
    <name>${escapeXml(siteConfig.name)}</name>
    <uri>${escapeXml(siteConfig.url)}</uri>
  </author>
${items.join("\n")}
</feed>
`;
}

/** Published stories always have one (enforced by the schema). */
function date(entry: StoryEntry): string {
  return entry.translation.updatedAt ?? "";
}

function timestamp(isoDate: string): string {
  return `${isoDate}T00:00:00Z`;
}

export function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}
