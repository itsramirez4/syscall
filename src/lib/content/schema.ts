import { z } from "zod";
import { locales, type Locale } from "@/config/locales";
import { categoryIds } from "@/content/categories";
import { isPrime, isPrimitiveRoot } from "@/lib/math/modular";
import { MAX_HALF } from "@/lib/math/half";
import { characters, MAX_MESSAGE } from "@/lib/math/huffman";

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

/**
 * A plain string, shown as-is in every locale, or one value per locale. A
 * per-locale record must cover every locale the entry is translated into
 * (`checkSourceLocales`).
 */
const localizableText = z.union([text, localized(text)]);
export type LocalizableText = z.infer<typeof localizableText>;

export function textFor(value: LocalizableText, locale: Locale): string | undefined {
  return typeof value === "string" ? value : value[locale];
}

/** Source fields that may differ by locale. */
const localizableSourceFields = ["title", "author", "publisher", "note"] as const;

export const sourceSchema = z.object({
  id: slugSchema,
  kind: z.enum(["book", "article", "web", "archive", "video"]),
  title: localizableText,
  author: localizableText.optional(),
  publisher: localizableText.optional(),
  year: z.number().int().min(1000).max(2100).optional(),
  url: z.url().optional(),
  accessed: isoDate.optional(),
  /** Note written for the reader. It is published. */
  note: localizableText.optional(),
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

/** Per-locale source fields must have a value in every translated locale. */
function checkSourceLocales(sources: readonly Source[], translated: readonly string[], ctx: z.RefinementCtx) {
  sources.forEach((source, index) => {
    for (const field of localizableSourceFields) {
      const value = source[field];
      if (value === undefined || typeof value === "string") continue;
      for (const locale of translated) {
        if (!Object.hasOwn(value, locale)) {
          ctx.addIssue({
            code: "custom",
            path: ["sources", index, field, locale],
            message: `Falta el idioma «${locale}» en «${field}» de la fuente «${source.id}»`,
          });
        }
      }
    }
  });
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

const bitPattern = z.string().regex(/^[01]+$/, "Solo puede contener 0 y 1");

const bitsBlock = z
  .object({
    type: z.literal("bits"),
    title: text.optional(),
    intro: text.optional(),
    /** Number of bits, shown most significant first. */
    width: z.number().int().min(1).max(16),
    /** Pattern shown on load (and without JavaScript), e.g. "00101010". */
    initial: bitPattern,
    /** Patterns the reader can load with one click. */
    presets: z.array(z.object({ label: text, bits: bitPattern })).optional(),
  })
  .superRefine((block, ctx) => {
    const check = (bits: string, path: (string | number)[]) => {
      if (bits.length !== block.width) {
        ctx.addIssue({
          code: "custom",
          path,
          message: `«${bits}» tiene ${bits.length} bits; el bloque tiene width ${block.width}`,
        });
      }
    };
    check(block.initial, ["initial"]);
    block.presets?.forEach((preset, index) => check(preset.bits, ["presets", index, "bits"]));
  });

const keyExchangeParty = z.object({ name: text, secret: z.number().int() });

/** Diffie–Hellman with small numbers: two parties agree a key over a public channel. */
const keyExchangeBlock = z
  .object({
    type: z.literal("keyExchange"),
    title: text.optional(),
    intro: text.optional(),
    /** Public prime modulus; kept small so every number stays readable. */
    prime: z.number().int().min(5).max(997),
    /** Public base; must be a primitive root of `prime`. */
    generator: z.number().int(),
    alice: keyExchangeParty,
    bob: keyExchangeParty,
    /** Who listens on the public channel. */
    eavesdropper: z.object({ name: text }),
  })
  .superRefine((block, ctx) => {
    if (!isPrime(block.prime)) {
      ctx.addIssue({ code: "custom", path: ["prime"], message: `${block.prime} no es primo` });
      return;
    }
    if (!isPrimitiveRoot(block.generator, block.prime)) {
      ctx.addIssue({
        code: "custom",
        path: ["generator"],
        message: `${block.generator} no es raíz primitiva de ${block.prime}`,
      });
    }
    for (const party of ["alice", "bob"] as const) {
      const { secret } = block[party];
      if (secret < 1 || secret > block.prime - 2) {
        ctx.addIssue({
          code: "custom",
          path: [party, "secret"],
          message: `El secreto debe estar entre 1 y ${block.prime - 2}`,
        });
      }
    }
  });

/** One printable ASCII character; "_" is the blank cell. */
const tapeSymbol = z.string().regex(/^[!-~]$/, "Un solo carácter ASCII visible (el «_» es la casilla vacía)");

/**
 * A Turing machine the reader runs step by step. The head starts on the first
 * input symbol, in state `start`; the machine halts when no rule matches its
 * state and the symbol under the head. `maxSteps` caps the demonstration, so a
 * machine that never halts simply reaches the cap.
 */
const turingMachineBlock = z
  .object({
    type: z.literal("turingMachine"),
    title: text.optional(),
    intro: text.optional(),
    start: slugSchema,
    maxSteps: z.number().int().min(1).max(500),
    rules: z
      .array(
        z.object({
          state: slugSchema,
          read: tapeSymbol,
          write: tapeSymbol,
          move: z.enum(["L", "R", "N"]),
          next: slugSchema,
        }),
      )
      .min(1),
    /** Tapes the reader can load; the first one is shown on load and without JavaScript. */
    inputs: z
      .array(
        z.object({
          label: text.optional(),
          tape: z.string().regex(/^[!-~]{1,20}$/, "Entre 1 y 20 caracteres ASCII visibles, sin espacios"),
        }),
      )
      .min(1),
  })
  .superRefine((block, ctx) => {
    // A machine is deterministic: one rule at most per (state, symbol).
    const duplicated = duplicatesOf(block.rules.map((rule) => `${rule.state}/${rule.read}`));
    if (duplicated) {
      ctx.addIssue({ code: "custom", path: ["rules"], message: `Reglas duplicadas (estado/símbolo): ${duplicated}` });
    }
    if (!block.rules.some((rule) => rule.state === block.start)) {
      ctx.addIssue({ code: "custom", path: ["start"], message: `El estado inicial «${block.start}» no tiene reglas` });
    }
  });

/** A decimal written as in code ("0.1", "-2049"), so its exact value is known. */
const decimalText = z
  .string()
  .regex(/^-?\d+(\.\d+)?$/, "Número decimal con punto, sin espacios ni exponentes (por ejemplo «0.1»)")
  .refine((value) => Math.abs(Number(value)) <= MAX_HALF, `Fuera del rango de la media precisión (±${MAX_HALF})`);

/**
 * A half-precision (16-bit) floating-point number whose bits the reader can
 * switch. Each preset is a decimal the reader wants to store; the block shows
 * the bits, the value actually stored and the rounding error. `sum` adds a
 * worked example: a + b computed in half precision versus a + b stored directly.
 */
const floatBitsBlock = z.object({
  type: z.literal("floatBits"),
  title: text.optional(),
  intro: text.optional(),
  /** The first preset is shown on load and without JavaScript. */
  presets: z.array(z.object({ label: text.optional(), value: decimalText })).min(1),
  sum: z.object({ a: decimalText, b: decimalText }).optional(),
});

/** A short message on one line: no control characters (tabs, line breaks…). */
const huffmanMessage = z
  .string()
  .regex(/^\P{Cc}+$/u, "Una sola línea, sin tabuladores ni saltos de línea")
  .refine((value) => characters(value).length <= MAX_MESSAGE, `Máximo ${MAX_MESSAGE} caracteres`);

/**
 * Huffman coding of a message the reader writes or picks. The block shows each
 * symbol's frequency and code, and the size of the message in plain 8-bit
 * characters, with a fixed-length code, with Huffman and at Shannon's limit.
 */
const huffmanBlock = z.object({
  type: z.literal("huffman"),
  title: text.optional(),
  intro: text.optional(),
  /** The first preset is shown on load and without JavaScript. */
  presets: z.array(z.object({ label: text.optional(), text: huffmanMessage })).min(1),
});

/**
 * Processes sharing one CPU in turns (round robin). Each program is a string of
 * steps: "c" computes for one tick and "s" is a system call for input/output,
 * which runs one tick in kernel mode and leaves the process waiting `ioTicks`
 * ticks for the device. The reader picks the length of the turn and steps
 * through the schedule.
 */
const schedulerBlock = z
  .object({
    type: z.literal("scheduler"),
    title: text.optional(),
    intro: text.optional(),
    /** Turn lengths the reader can pick, in ticks; the first is shown on load and without JavaScript. */
    quanta: z.array(z.number().int().min(1).max(8)).min(1),
    ioTicks: z.number().int().min(1).max(8),
    processes: z
      .array(
        z.object({
          name: z.string().trim().min(1).max(12),
          program: z
            .string()
            .regex(/^[cs]{0,15}c$/, "Entre 1 y 16 pasos «c» (calcular) o «s» (llamada al sistema), terminando en «c»"),
        }),
      )
      .min(2)
      .max(4),
  })
  .superRefine((block, ctx) => {
    const quanta = duplicatesOf(block.quanta.map(String));
    if (quanta) ctx.addIssue({ code: "custom", path: ["quanta"], message: `Turnos repetidos: ${quanta}` });
    const names = duplicatesOf(block.processes.map((process) => process.name));
    if (names) ctx.addIssue({ code: "custom", path: ["processes"], message: `Nombres de proceso repetidos: ${names}` });
  });

export const storyBlockSchema = z.discriminatedUnion("type", [
  ...baseBlocks,
  timelineBlock,
  definitionExplorerBlock,
  bitsBlock,
  keyExchangeBlock,
  turingMachineBlock,
  floatBitsBlock,
  huffmanBlock,
  schedulerBlock,
]);
export type StoryBlock = z.infer<typeof storyBlockSchema>;
export type TimelineBlock = z.infer<typeof timelineBlock>;
export type DefinitionExplorerBlock = z.infer<typeof definitionExplorerBlock>;
export type BitsBlock = z.infer<typeof bitsBlock>;
export type KeyExchangeBlock = z.infer<typeof keyExchangeBlock>;
export type TuringMachineBlock = z.infer<typeof turingMachineBlock>;
export type FloatBitsBlock = z.infer<typeof floatBitsBlock>;
export type HuffmanBlock = z.infer<typeof huffmanBlock>;
export type SchedulerBlock = z.infer<typeof schedulerBlock>;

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
    /** Up to three story ids suggested at the end, in order. Unknown ids are caught in lib/content/nexora. */
    related: z.array(slugSchema).max(3, "Máximo tres historias relacionadas").optional(),
    translations: localized(storyTranslationSchema),
    sources: z.array(sourceSchema),
  })
  .superRefine((story, ctx) => {
    const relatedIds = new Set<string>();
    story.related?.forEach((id, index) => {
      if (id === story.id || relatedIds.has(id)) {
        ctx.addIssue({
          code: "custom",
          path: ["related", index],
          message: id === story.id ? "Una historia no puede relacionarse consigo misma" : `Historia relacionada duplicada «${id}»`,
        });
      }
      relatedIds.add(id);
    });
    const sourceIds = checkUniqueSourceIds(story.sources, ctx);
    checkSourceLocales(story.sources, Object.keys(story.translations), ctx);
    for (const [locale, translation] of Object.entries(story.translations)) {
      // The Atom feed dates every entry with it.
      if (translation?.status === "published" && !translation.updatedAt) {
        ctx.addIssue({
          code: "custom",
          path: ["translations", locale, "updatedAt"],
          message: "Una historia publicada necesita `updatedAt` (se usa en el feed)",
        });
      }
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
    checkSourceLocales(course.sources, Object.keys(course.translations), ctx);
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
  "original",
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
  /** Nexora story this resource belongs to; it is listed at the end of that story. */
  relatedStoryId: slugSchema.optional(),
});
export type Resource = z.infer<typeof resourceSchema>;

/* ---------- Tools (Syscall Tools) ---------- */

export const toolTypes = ["practica", "utilidad", "simulador", "referencia"] as const;
export const toolAudiences = ["estudiantes", "sysadmins", "todos"] as const;
/** Ordered as listed: available tools first, then beta, then upcoming. */
export const toolAvailabilities = ["disponible", "beta", "proximamente"] as const;

export const toolSchema = z
  .object({
    id: slugSchema,
    /** Editorial status: only `published` tools are listed. */
    status: editorialStatusSchema,
    /** Whether the tool itself can be used yet. */
    availability: z.enum(toolAvailabilities),
    type: z.enum(toolTypes),
    category: categorySchema,
    audience: z.enum(toolAudiences),
    /** Short code drawn on the card, e.g. "/24". */
    glyph: z.string().trim().min(1).max(6),
    /** A tool is listed in a locale only if it has a title and a description in it. */
    title: localized(text),
    description: localized(text),
    /** Internal path of the tool's page. Required once the tool can be used; forbidden before. */
    url: z.string().regex(/^\/[^\s]*$/, "Ruta interna esperada (por ejemplo «/tools/subnetting»)").optional(),
  })
  .superRefine((tool, ctx) => {
    if (tool.availability !== "proximamente" && !tool.url) {
      ctx.addIssue({ code: "custom", path: ["url"], message: "Una herramienta disponible o en beta necesita `url`" });
    }
    if (tool.availability === "proximamente" && tool.url) {
      ctx.addIssue({
        code: "custom",
        path: ["url"],
        message: "Una herramienta «próximamente» no lleva `url`: el enlace estaría roto",
      });
    }
  });
export type Tool = z.infer<typeof toolSchema>;

export const toolListSchema = z.array(toolSchema).superRefine((tools, ctx) => {
  const duplicated = duplicatesOf(tools.map((tool) => tool.id));
  if (duplicated) ctx.addIssue({ code: "custom", message: `IDs de herramienta duplicados: ${duplicated}` });
});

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
