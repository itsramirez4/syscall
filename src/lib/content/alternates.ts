import { locales, type Locale } from "@/config/locales";
import { buildPath, isRouteAvailable } from "@/config/routes";
import { courses } from "@/content/clases";
import { stories } from "@/content/nexora";
import { NAVAJA_TOOL_ID, extraToolPages, toolPages } from "@/config/toolPages";
import { getTools } from "./catalog";
import { coursePath, flattenLessons, getCourseLocales } from "./clases";
import { getStoryLocales, storyPath } from "./nexora";
import { isPreviewEnabled } from "./visibility";

/** Public paths of one piece of content in every locale where it exists. */
export type AlternateEntry = Partial<Record<Locale, string>>;

/**
 * Table used by the language switcher and hreflang tags to find the
 * equivalent page in another language (slugs are localized). Content
 * missing in the target locale falls back to the section index.
 */
export function getAlternateTable(preview = isPreviewEnabled()): AlternateEntry[] {
  const table: AlternateEntry[] = [];

  for (const story of stories) {
    const entry: AlternateEntry = {};
    for (const locale of getStoryLocales(story, preview)) {
      entry[locale] = storyPath(locale, story.translations[locale]!);
    }
    table.push(entry);
  }

  for (const course of courses) {
    const available = getCourseLocales(course, preview);
    const courseEntry: AlternateEntry = {};
    for (const locale of available) {
      courseEntry[locale] = coursePath(locale, course.translations[locale]!.slug);
    }
    table.push(courseEntry);

    // Lessons are matched by position because their slugs are localized.
    const lessonLists = new Map(available.map((locale) => [locale, flattenLessons(course.translations[locale]!)]));
    const max = Math.max(0, ...[...lessonLists.values()].map((list) => list.length));
    for (let index = 0; index < max; index++) {
      const lessonEntry: AlternateEntry = {};
      for (const locale of available) {
        const item = lessonLists.get(locale)?.[index];
        if (item) {
          lessonEntry[locale] = coursePath(locale, course.translations[locale]!.slug, item.lesson.slug);
        }
      }
      table.push(lessonEntry);
    }
  }

  // Syscall Tools pages that can be used. Their `url` is the path in the default locale.
  for (const locale of locales.filter((item) => isRouteAvailable(item, "tools"))) {
    for (const tool of getTools(locale, preview)) {
      if (tool.url && tool.availability !== "proximamente") table.push({ [locale]: tool.url });
      // The Swiss army knife's tools also have a page each.
      if (tool.id === NAVAJA_TOOL_ID && tool.availability !== "proximamente") {
        for (const page of toolPages) table.push({ [locale]: buildPath(locale, "tools", page.slug) });
        for (const slug of extraToolPages) table.push({ [locale]: buildPath(locale, "tools", slug) });
      }
    }
  }

  return table.filter((entry) => locales.some((locale) => entry[locale]));
}
