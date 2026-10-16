import { defineContent, videoSchema } from "@/lib/content/schema";
import { z } from "zod";

/**
 * Video catalog. Only add real, published videos with their real URL.
 * Example entry (do not uncomment with fake data):
 * {
 *   id: "primer-computador-documental",
 *   status: "published",
 *   platform: "youtube",
 *   url: "https://www.youtube.com/watch?v=REAL_ID",
 *   publishedAt: "2026-01-01",
 *   category: "historia-informatica",
 *   languages: ["es"],
 *   title: { es: "…" },
 *   description: { es: "…" },
 *   relatedStoryId: "primer-computador",
 * }
 */
export const videos = defineContent(z.array(videoSchema), [], "videos");
