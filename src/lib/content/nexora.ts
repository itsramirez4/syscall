import { locales, type Locale } from "@/config/locales";
import { buildPath } from "@/config/routes";
import { stories as registeredStories } from "@/content/nexora";
import { withoutEditorialNotes } from "./editorial";
import { assertUniqueEntries, estimateMinutes } from "./registry";
import type { Story, StoryBlock, StoryTranslation } from "./schema";
import { isPreviewEnabled, isVisible } from "./visibility";

assertUniqueEntries("nexora", registeredStories);

export type StoryEntry = {
  story: Story;
  locale: Locale;
  translation: StoryTranslation;
};

export function getStories(
  locale: Locale,
  preview = isPreviewEnabled(),
  source: readonly Story[] = registeredStories,
): StoryEntry[] {
  return source.flatMap((original) => {
    const story = preview ? original : withoutEditorialNotes(original);
    const translation = story.translations[locale];
    return translation && isVisible(translation.status, preview) ? [{ story, locale, translation }] : [];
  });
}

export function getStoryBySlug(
  locale: Locale,
  slug: string,
  preview = isPreviewEnabled(),
  source: readonly Story[] = registeredStories,
): StoryEntry | undefined {
  return getStories(locale, preview, source).find((entry) => entry.translation.slug === slug);
}

/** Locales in which this story can be read. */
export function getStoryLocales(story: Story, preview = isPreviewEnabled()): Locale[] {
  return locales.filter((locale) => {
    const translation = story.translations[locale];
    return translation !== undefined && isVisible(translation.status, preview);
  });
}

export function storyPath(locale: Locale, translation: Pick<StoryTranslation, "slug">): string {
  return buildPath(locale, "nexora", translation.slug);
}

export function storyMinutes(translation: StoryTranslation): number {
  return (
    translation.estimatedMinutes ??
    estimateMinutes(translation.chapters.flatMap((chapter) => blockTexts(chapter.blocks)))
  );
}

function blockTexts(blocks: StoryBlock[]): string[] {
  return blocks.flatMap((block) => {
    switch (block.type) {
      case "paragraphs":
        return block.paragraphs;
      case "list":
        return block.items;
      case "callout":
      case "heading":
        return [block.text];
      case "timeline":
        return block.items.flatMap((item) => [item.title, item.text]);
      case "definitionExplorer":
        return [block.intro ?? "", ...block.machines.map((machine) => machine.note)];
      case "bits":
      case "keyExchange":
        return [block.intro ?? ""];
      default:
        return [];
    }
  });
}
