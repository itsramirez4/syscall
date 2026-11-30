import type { Locale } from "@/config/locales";
import { stories as registeredStories } from "@/content/nexora";
import { resources as registeredResources } from "@/content/recursos";
import { tools as registeredTools } from "@/content/tools";
import { videos as registeredVideos } from "@/content/videos";
import { ContentValidationError, toolAvailabilities, type Resource, type Story, type Tool, type Video } from "./schema";
import { isPreviewEnabled, isVisible } from "./visibility";

assertStoryLinksExist();

/** Fails fast if a video or resource names a Nexora story that is not registered. */
export function assertStoryLinksExist(
  videos: readonly Video[] = registeredVideos,
  resources: readonly Resource[] = registeredResources,
  stories: readonly Story[] = registeredStories,
): void {
  const ids = new Set(stories.map((story) => story.id));
  const problems = [...videos, ...resources]
    .filter((entry) => entry.relatedStoryId !== undefined && !ids.has(entry.relatedStoryId))
    .map((entry) => `✖ «${entry.id}» enlaza una historia que no existe: «${entry.relatedStoryId}»`);
  if (problems.length > 0) throw new ContentValidationError("catalog", problems.join("\n"));
}

export type LocalizedVideo = Video & { localTitle: string; localDescription: string };
export type LocalizedResource = Resource & { localDescription: string };

const platformNames = { youtube: "YouTube", vimeo: "Vimeo", other: "" } as const;

/** Display name of the platform hosting a video. */
export function videoPlatformName(video: Video): string {
  return video.platformLabel ?? platformNames[video.platform];
}

/** Videos that are visible and have a title and description in this locale. */
export function getVideos(
  locale: Locale,
  preview = isPreviewEnabled(),
  source: readonly Video[] = registeredVideos,
): LocalizedVideo[] {
  return source
    .filter((video) => isVisible(video.status, preview))
    .flatMap((video) => {
      const localTitle = video.title[locale];
      const localDescription = video.description[locale];
      return localTitle && localDescription ? [{ ...video, localTitle, localDescription }] : [];
    })
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

/** Resources that are visible and described in this locale. */
export function getResources(
  locale: Locale,
  preview = isPreviewEnabled(),
  source: readonly Resource[] = registeredResources,
): LocalizedResource[] {
  return source
    .filter((resource) => isVisible(resource.status, preview))
    .flatMap((resource) => {
      const localDescription = resource.description[locale];
      return localDescription ? [{ ...resource, localDescription }] : [];
    });
}

export type LocalizedTool = Tool & { localTitle: string; localDescription: string };

/**
 * Tools that are visible and have a title and description in this locale:
 * available first, then beta, then upcoming; content order within each group.
 */
export function getTools(
  locale: Locale,
  preview = isPreviewEnabled(),
  source: readonly Tool[] = registeredTools,
): LocalizedTool[] {
  return source
    .filter((tool) => isVisible(tool.status, preview))
    .flatMap((tool) => {
      const localTitle = tool.title[locale];
      const localDescription = tool.description[locale];
      return localTitle && localDescription ? [{ ...tool, localTitle, localDescription }] : [];
    })
    .map((tool, index) => ({ tool, index }))
    .sort(
      (a, b) =>
        toolAvailabilities.indexOf(a.tool.availability) - toolAvailabilities.indexOf(b.tool.availability) ||
        a.index - b.index,
    )
    .map(({ tool }) => tool);
}
