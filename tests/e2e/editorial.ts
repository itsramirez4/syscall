import { courses } from "@/content/clases";
import { stories } from "@/content/nexora";

/** Every internal editorial note in the registered content (sources and translations). */
export function allEditorialNotes(): string[] {
  return [...stories, ...courses].flatMap((entry) => [
    ...entry.sources.flatMap((source) => (source.editorialNote ? [source.editorialNote] : [])),
    ...Object.values(entry.translations).flatMap((translation) =>
      translation?.editorialNote ? [translation.editorialNote] : [],
    ),
  ]);
}

/** Explorer verdicts of the pilot story, read from the content file (single source of truth). */
export function pilotExplorer() {
  const translation = stories.find((story) => story.id === "primer-computador")!.translations.es!;
  const block = translation.chapters.flatMap((chapter) => chapter.blocks).find((b) => b.type === "definitionExplorer");
  if (block?.type !== "definitionExplorer") throw new Error("Pilot story has no explorer");
  return block;
}
