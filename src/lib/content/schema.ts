import { z } from "zod";
import { locales } from "@/config/locales";
import { categoryIds } from "@/content/categories";

/**
 * Content schemas. Every content file is validated at module load
 * (`defineContent`), so an invalid file breaks `next dev` / `next build`
 * with a readable error instead of publishing a broken page.
 * See CONTENT_GUIDE.md.
 */

export const editorialStatusSchema = z.enum(["draft", "review", "published", "archived"]);
export type EditorialStatus = z.infer<typeof editorialStatusSchema>;

const text = z.string().trim().min(1);
export const slugSchema = z
  .string()
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Debe ser un slug en minúsculas, ASCII y con guiones");
const isoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Fecha ISO esperada (AAAA-MM-DD)");
const localeSchema = z.enum(locales);
export const categorySchema = z.enum(categoryIds);

function localized<T extends z.ZodType>(schema: T) {
  return z
    .partialRecord(localeSchema, schema)
    .refine((value) => Object.keys(value).length > 0, "Se necesita al menos un idioma");
}

export const imageSchema = z.object({
  src: text,
  alt: text,
  width: z.number().int().positive(),
  height: z.number().int().positive(),
  /** Provenance is mandatory: who made it and under which licence. */
  credit: text,
  license: text,
  sourceUrl: z.url().optional(),
});

export const sourceSchema = z.object({
  id: slugSchema,
  kind: z.enum(["book", "article", "web", "archive", "video"]),
  title: text,
  author: text.optional(),
  publisher: text.optional(),
  year: z.number().int().min(1000).max(2100).optional(),
  url: z.url().optional(),
  accessed: isoDate.optional(),
  /** Note written for the reader. It is published. */
  note: text.optional(),
  /**
   * Internal note (research, verification, pending work). It is stripped from
   * the data outside preview mode (see lib/content/editorial.ts) and is never
   * rendered on public pages.
   */
  editorialNote: text.optional(),
});
export type Source = z.infer<typeof sourceSchema>;

/** Adds one issue per reference that does not match a declared source id. */
function checkSourceRefs(
  refs: readonly string[],
  sourceIds: ReadonlySet<string>,
  ctx: z.RefinementCtx,
  path: (string | number)[],
) {
  for (const ref of refs) {
    if (!sourceIds.has(ref)) {
      ctx.addIssue({ code: "custom", path, message: `Referencia a una fuente inexistente «${ref}»` });
    }
  }
}

/** Ids that appear more than once, each listed once, as «a», «b». */
function duplicatesOf(ids: readonly string[]): string | null {
  const seen = new Set<string>();
  const repeated = new Set<string>();
  for (const id of ids) (seen.has(id) ? repeated : seen).add(id);
  return repeated.size > 0 ? [...repeated].map((id) => `«${id}»`).join(", ") : null;
}

function checkUniqueSourceIds(sources: readonly Source[], ctx: z.RefinementCtx): Set<string> {
  const duplicated = duplicatesOf(sources.map((source) => source.id));
  if (duplicated) {
    ctx.addIssue({ code: "custom", path: ["sources"], message: `IDs de fuente duplicados: ${duplicated}` });
  }
  return new Set(sources.map((source) => source.id));
}

/* ---------- Blocks shared by stories and lessons ---------- */

const paragraphsBlock = z.object({
  type: z.literal("paragraphs"),
  paragraphs: z.array(text).min(1),
});

const headingBlock = z.object({ type: z.literal("heading"), text });

const calloutBlock = z.object({
  type: z.literal("callout"),
  /** Makes the epistemic status explicit (see CONTENT_GUIDE.md → Rigor). */
  tone: z.enum(["fact", "interpretation", "debated", "uncertain"]),
  title: text.optional(),
  text,
  sourceIds: z.array(slugSchema).optional(),
});

const listBlock = z.object({
  type: z.literal("list"),
  ordered: z.boolean().optional(),
  items: z.array(text).min(1),
});

const codeBlock = z.object({
  type: z.literal("code"),
  language: text,
  code: text,
  caption: text.optional(),
});

const figureBlock = z.object({
  type: z.literal("figure"),
  image: imageSchema,
  caption: text.optional(),
});

const baseBlocks = [paragraphsBlock, headingBlock, calloutBlock, listBlock, codeBlock, figureBlock] as const;

export const contentBlockSchema = z.discriminatedUnion("type", [...baseBlocks]);
export type ContentBlock = z.infer<typeof contentBlockSchema>;

/* ---------- Nexora-specific blocks ---------- */

const timelineBlock = z.object({
  type: z.literal("timeline"),
  title: text.optional(),
  items: z
    .array(
      z.object({
        id: slugSchema,
        /** Display label, e.g. "1941" or "1943–1944". */
        date: text,
        title: text,
        text,
        sourceIds: z.array(slugSchema).optional(),
      }),
    )
    .min(2),
});

const criterionValue = z.enum(["yes", "no", "partial"]);

const definitionExplorerBlock = z
  .object({
    type: z.literal("definitionExplorer"),
    title: text.optional(),
    intro: text.optional(),
    criteria: z.array(z.object({ id: slugSchema, label: text, description: text })).min(2),
    machines: z
      .array(
        z.object({
          id: slugSchema,
          name: text,
          date: text,
          place: text,
          note: text,
          meets: z.record(z.string(), criterionValue),
        }),
      )
      .min(2),
  })
  .superRefine((block, ctx) => {
    const ids = block.criteria.map((criterion) => criterion.id);
    const known = new Set(ids);
    const duplicatedCriteria = duplicatesOf(ids);
    if (duplicatedCriteria) {
      ctx.addIssue({ code: "custom", path: ["criteria"], message: `IDs de criterio duplicados: ${duplicatedCriteria}` });
    }
    const duplicatedMachines = duplicatesOf(block.machines.map((machine) => machine.id));
    if (duplicatedMachines) {
      ctx.addIssue({ code: "custom", path: ["machines"], message: `IDs de máquina duplicados: ${duplicatedMachines}` });
    }
    block.machines.forEach((machine, index) => {
      // Every criterion needs a verdict for every machine…
      for (const id of ids) {
        // Own property only: `in` would also match inherited keys such as "constructor".
        if (!Object.hasOwn(machine.meets, id)) {
          ctx.addIssue({
            code: "custom",
            path: ["machines", index, "meets", id],
            message: `Falta el valor del criterio «${id}» para «${machine.id}»`,
          });
        }
      }
      // …and every verdict must belong to a declared criterion (catches typos).
      for (const key of Object.keys(machine.meets)) {
        if (!known.has(key)) {
          ctx.addIssue({
            code: "custom",
            path: ["machines", index, "meets", key],
            message: `Criterio desconocido «${key}» en «${machine.id}». Criterios válidos: ${ids.join(", ")}`,
          });
        }
      }
    });
  });

export const storyBlockSchema = z.discriminatedUnion("type", [
  ...baseBlocks,
  timelineBlock,
  definitionExplorerBlock,
]);
export type StoryBlock = z.infer<typeof storyBlockSchema>;
export type TimelineBlock = z.infer<typeof timelineBlock>;
export type DefinitionExplorerBlock = z.infer<typeof definitionExplorerBlock>;

/* ---------- Stories (Nexora) ---------- */

const storyTranslationSchema = z.object({
  status: editorialStatusSchema,
  slug: slugSchema,
  title: text,
  subtitle: text.optional(),
  description: text.max(220, "La descripción se usa en metadatos: máximo 220 caracteres"),
  estimatedMinutes: z.number().int().positive().optional(),
  updatedAt: isoDate.optional(),
  /** Internal note shown only in preview mode. */
  editorialNote: text.optional(),
  chapters: z
    .array(
      z.object({
        id: slugSchema,
        title: text,
        kicker: text.optional(),
        blocks: z.array(storyBlockSchema).min(1),
      }),
    )
    .min(1),
});
export type StoryTranslation = z.infer<typeof storyTranslationSchema>;

export const storySchema = z
  .object({
    id: slugSchema,
    category: categorySchema,
    cover: imageSchema.optional(),
    translations: localized(storyTranslationSchema),
    sources: z.array(sourceSchema),
  })
  .superRefine((story, ctx) => {
    const sourceIds = checkUniqueSourceIds(story.sources, ctx);
    for (const [locale, translation] of Object.entries(story.translations)) {
      const chapterIds = new Set<string>();
      translation?.chapters.forEach((chapter, chapterIndex) => {
        if (chapterIds.has(chapter.id)) {
          ctx.addIssue({
            code: "custom",
            path: ["translations", locale, "chapters", chapterIndex, "id"],
            message: `Capítulo duplicado «${chapter.id}»`,
          });
        }
        chapterIds.add(chapter.id);
        checkSourceRefs(collectSourceRefs(chapter.blocks), sourceIds, ctx, [
          "translations",
          locale,
          "chapters",
          chapterIndex,
        ]);
      });
    }
  });
export type Story = z.infer<typeof storySchema>;

function collectSourceRefs(blocks: readonly (StoryBlock | ContentBlock)[]): string[] {
  return blocks.flatMap((block) => {
    if (block.type === "callout") return block.sourceIds ?? [];
    if (block.type === "timeline") return block.items.flatMap((item) => item.sourceIds ?? []);
    return [];
  });
}

/* ---------- Courses (Clases) ---------- */

const lessonSchema = z.object({
  slug: slugSchema,
  title: text,
  summary: text,
  blocks: z.array(contentBlockSchema).min(1),
});
export type Lesson = z.infer<typeof lessonSchema>;

const courseTranslationSchema = z
  .object({
    status: editorialStatusSchema,
    slug: slugSchema,
    title: text,
    description: text.max(220),
    level: z.enum(["inicial", "intermedio", "avanzado"]).optional(),
    updatedAt: isoDate.optional(),
    editorialNote: text.optional(),
    modules: z
      .array(z.object({ id: slugSchema, title: text, lessons: z.array(lessonSchema).min(1) }))
      .min(1),
  })
  .superRefine((course, ctx) => {
    const seen = new Set<string>();
    for (const lesson of course.modules.flatMap((module) => module.lessons)) {
      if (seen.has(lesson.slug)) {
        ctx.addIssue({ code: "custom", path: ["modules"], message: `Lección duplicada «${lesson.slug}»` });
      }
      seen.add(lesson.slug);
    }
  });
export type CourseTranslation = z.infer<typeof courseTranslationSchema>;

export const courseSchema = z
  .object({
    id: slugSchema,
    category: categorySchema,
    cover: imageSchema.optional(),
    translations: localized(courseTranslationSchema),
    sources: z.array(sourceSchema),
  })
  .superRefine((course, ctx) => {
    const sourceIds = checkUniqueSourceIds(course.sources, ctx);
    for (const [locale, translation] of Object.entries(course.translations)) {
      translation?.modules.forEach((module, moduleIndex) => {
        module.lessons.forEach((lesson, lessonIndex) => {
          checkSourceRefs(collectSourceRefs(lesson.blocks), sourceIds, ctx, [
            "translations",
            locale,
            "modules",
            moduleIndex,
            "lessons",
            lessonIndex,
          ]);
        });
      });
    }
  });
export type Course = z.infer<typeof courseSchema>;

/* ---------- Videos ---------- */

export const videoSchema = z.object({
  id: slugSchema,
  status: editorialStatusSchema,
  platform: z.enum(["youtube", "vimeo", "other"]),
  /** Human label for "other" platforms. */
  platformLabel: text.optional(),
  url: z.url(),
  publishedAt: isoDate,
  category: categorySchema,
  /** Spoken language(s) of the video. */
  languages: z.array(localeSchema).min(1),
  title: localized(text),
  description: localized(text),
  /** Nexora story this video complements, if any. */
  relatedStoryId: slugSchema.optional(),
});
export type Video = z.infer<typeof videoSchema>;

/* ---------- Resources ---------- */

export const resourceTypes = [
  "guia",
  "referencia",
  "documentacion",
  "herramienta",
  "diagrama",
  "descarga",
] as const;

export const resourceSchema = z.object({
  id: slugSchema,
  status: editorialStatusSchema,
  type: z.enum(resourceTypes),
  category: categorySchema,
  /** BCP 47 code of the resource's own language (e.g. "en"). */
  language: z.string().regex(/^[a-z]{2}(-[A-Z]{2})?$/),
  /** Proper names are not translated. */
  title: text,
  /** A resource is listed in a locale only if it has a description in it. */
  description: localized(text),
  source: text,
  /** External URL or a path to a file in /public. */
  url: z.union([z.url(), z.string().regex(/^\/[^\s]*$/)]),
  license: text.optional(),
  updatedAt: isoDate.optional(),
});
export type Resource = z.infer<typeof resourceSchema>;

/* ---------- Validation entry point ---------- */

export class ContentValidationError extends Error {
  constructor(label: string, details: string) {
    super(`[contenido] «${label}» no es válido:\n${details}`);
    this.name = "ContentValidationError";
  }
}

export function defineContent<T extends z.ZodType>(schema: T, data: unknown, label: string): z.infer<T> {
  const result = schema.safeParse(data);
  if (!result.success) {
    throw new ContentValidationError(label, z.prettifyError(result.error));
  }
  return result.data;
}
