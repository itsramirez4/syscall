import { locales, type Locale } from "@/config/locales";
import { buildPath } from "@/config/routes";
import { stories as registeredStories } from "@/content/nexora";
import { withoutEditorialNotes } from "./editorial";
import { assertUniqueEntries, estimateMinutes } from "./registry";
import { ContentValidationError, type Story, type StoryBlock, type StoryTranslation } from "./schema";
import { isPreviewEnabled, isVisible } from "./visibility";

assertUniqueEntries("nexora", registeredStories);
assertRelatedStoriesExist(registeredStories);

/** Fails fast if a story's `related` names a story that is not registered. */
export function assertRelatedStoriesExist(source: readonly Story[]): void {
  const ids = new Set(source.map((story) => story.id));
  const problems = source.flatMap((story) =>
    (story.related ?? [])
      .filter((id) => !ids.has(id))
      .map((id) => `✖ «${story.id}» relaciona una historia que no existe: «${id}»`),
  );
  if (problems.length > 0) throw new ContentValidationError("nexora", problems.join("\n"));
}

/**
 * Up to `limit` stories to read next, visible in the same locale: the editor's
 * `related` picks first, then the same category, then the rest of the catalog
 * starting after this story (so the fallback differs from story to story).
 */
export function getRelatedStories(
  entry: StoryEntry,
  limit = 3,
  preview = isPreviewEnabled(),
  source: readonly Story[] = registeredStories,
): StoryEntry[] {
  const position = source.findIndex((story) => story.id === entry.story.id);
  const candidates = getStories(entry.locale, preview, source).filter((other) => other.story.id !== entry.story.id);
  const rest = [
    ...candidates.filter((other) => source.findIndex((story) => story.id === other.story.id) > position),
    ...candidates.filter((other) => source.findIndex((story) => story.id === other.story.id) < position),
  ];
  const picks = (entry.story.related ?? []).flatMap((id) => candidates.filter((other) => other.story.id === id));
  const sameCategory = rest.filter((other) => other.story.category === entry.story.category);
  return [...new Set([...picks, ...sameCategory, ...rest])].slice(0, limit);
}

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
