import { describe, expect, it } from "vitest";
import { getResources, getVideos } from "@/lib/content/catalog";
import { getCourses, getLesson } from "@/lib/content/clases";
import { getStories, getStoryBySlug } from "@/lib/content/nexora";
import { assertUniqueEntries } from "@/lib/content/registry";
import {
  ContentValidationError,
  courseSchema,
  defineContent,
  storySchema,
  type Story,
} from "@/lib/content/schema";
import { courses } from "@/content/clases";
import { stories } from "@/content/nexora";
import { isVisible } from "@/lib/content/visibility";
import { evaluateMachine, verdictFor, type Verdict } from "@/features/nexora/story/explorer";
import { format } from "@/lib/i18n/format";
import es from "@/content/translations/es";
import en from "@/content/translations/en";

const chapter = {
  id: "intro",
  title: "Intro",
  blocks: [{ type: "paragraphs", paragraphs: ["Texto."] }],
};

function makeStory(overrides: Record<string, unknown> = {}) {
  return {
    id: "demo",
    category: "hardware",
    sources: [{ id: "s1", kind: "web", title: "Fuente" }],
    translations: {
      es: { status: "published", slug: "demo", title: "Demo", description: "Desc", chapters: [chapter] },
    },
    ...overrides,
  };
}

describe("visibility", () => {
  it("only published content is public outside preview", () => {
    expect(isVisible("published", false)).toBe(true);
    expect(isVisible("draft", false)).toBe(false);
    expect(isVisible("review", false)).toBe(false);
    expect(isVisible("archived", false)).toBe(false);
    expect(isVisible("draft", true)).toBe(true);
  });

  it("drafts are excluded from public catalogs", () => {
    // The pilot story and the example course are drafts.
    expect(getStories("es", false)).toEqual([]);
    expect(getStoryBySlug("es", "primer-computador", false)).toBeUndefined();
    expect(getStoryBySlug("es", "primer-computador", true)).toBeDefined();
    expect(getCourses("es", false)).toEqual([]);
    expect(getResources("es", false)).toEqual([]);
    expect(getVideos("es", false)).toEqual([]);
  });

  it("missing translations are not listed", () => {
    expect(getStories("en", true)).toEqual([]);
    expect(getStoryBySlug("en", "primer-computador", true)).toBeUndefined();
  });
});

describe("schema validation", () => {
  it("accepts a valid story", () => {
    expect(() => defineContent(storySchema, makeStory(), "demo")).not.toThrow();
  });

  it("rejects missing required fields with a readable error", () => {
    const broken = makeStory();
    delete (broken.translations.es as Record<string, unknown>).title;
    expect(() => defineContent(storySchema, broken, "demo")).toThrow(ContentValidationError);
    expect(() => defineContent(storySchema, broken, "demo")).toThrow(/title/);
  });

  it("rejects invalid slugs", () => {
    const broken = makeStory();
    (broken.translations.es as Record<string, unknown>).slug = "Primer Computador";
    expect(() => defineContent(storySchema, broken, "demo")).toThrow(ContentValidationError);
  });

  it("rejects references to unknown sources", () => {
    const broken = makeStory();
    (broken.translations.es as { chapters: unknown[] }).chapters = [
      { ...chapter, blocks: [{ type: "callout", tone: "fact", text: "x", sourceIds: ["nope"] }] },
    ];
    expect(() => defineContent(storySchema, broken, "demo")).toThrow(/nope/);
  });

  it("rejects stories without any translation", () => {
    expect(() => defineContent(storySchema, makeStory({ translations: {} }), "demo")).toThrow(ContentValidationError);
  });

  it("detects duplicate slugs across entries", () => {
    const story = defineContent(storySchema, makeStory(), "demo") as Story;
    expect(() => assertUniqueEntries("t", [story, { ...story, id: "other" }])).toThrow(/slug duplicado/);
  });
});

describe("content helpers", () => {
  it("resolves lessons with previous/next navigation", () => {
    const lesson = getLesson("es", "redes", "modelo-osi", true);
    expect(lesson?.index).toBe(1);
    expect(lesson?.previous?.slug).toBe("que-es-una-red");
    expect(lesson?.next).toBeUndefined();
    expect(getLesson("es", "redes", "no-existe", true)).toBeUndefined();
  });

  it("pilot story declares sources", () => {
    const entry = getStoryBySlug("es", "primer-computador", true);
    expect(entry?.story.sources.length).toBeGreaterThan(0);
  });
});

describe("definition explorer validation", () => {
  function explorerStory(machines: unknown[], criteria = [
    { id: "a", label: "A", description: "Criterio A" },
    { id: "b", label: "B", description: "Criterio B" },
  ]) {
    return makeStory({
      translations: {
        es: {
          status: "draft",
          slug: "demo",
          title: "Demo",
          description: "Desc",
          chapters: [{ id: "c", title: "C", blocks: [{ type: "definitionExplorer", criteria, machines }] }],
        },
      },
    });
  }
  const machine = (id: string, meets: Record<string, string>) => ({ id, name: id, date: "1940", place: "X", note: "n", meets });

  it("accepts complete criteria", () => {
    const data = explorerStory([machine("m1", { a: "yes", b: "no" }), machine("m2", { a: "partial", b: "yes" })]);
    expect(() => defineContent(storySchema, data, "demo")).not.toThrow();
  });

  it("rejects a missing criterion, naming machine and criterion", () => {
    const data = explorerStory([machine("m1", { a: "yes" }), machine("m2", { a: "no", b: "no" })]);
    expect(() => defineContent(storySchema, data, "demo")).toThrow(/Falta el valor del criterio «b» para «m1»/);
  });

  it("rejects an unknown or misspelled criterion key, naming machine and key", () => {
    const data = explorerStory([
      machine("m1", { a: "yes", b: "no", programabel: "yes" }),
      machine("m2", { a: "no", b: "no" }),
    ]);
    expect(() => defineContent(storySchema, data, "demo")).toThrow(/Criterio desconocido «programabel» en «m1»/);
  });

  it("rejects duplicate criterion and machine ids", () => {
    const dupCriteria = explorerStory(
      [machine("m1", { a: "yes" }), machine("m2", { a: "no" })],
      [
        { id: "a", label: "A", description: "A" },
        { id: "a", label: "A2", description: "A2" },
      ],
    );
    expect(() => defineContent(storySchema, dupCriteria, "demo")).toThrow(/IDs de criterio duplicados: «a»/);
    const dupMachines = explorerStory([machine("m1", { a: "yes", b: "no" }), machine("m1", { a: "no", b: "no" })]);
    expect(() => defineContent(storySchema, dupMachines, "demo")).toThrow(/IDs de máquina duplicados: «m1»/);
  });

  it("names the duplicated source id", () => {
    const data = makeStory({
      sources: [
        { id: "s1", kind: "web", title: "A" },
        { id: "s1", kind: "web", title: "B" },
      ],
    });
    expect(() => defineContent(storySchema, data, "demo")).toThrow(/IDs de fuente duplicados: «s1»/);
  });

  it("detects a missing criterion even when its id is an inherited property name (constructor)", () => {
    const criteria = [
      { id: "constructor", label: "C", description: "Criterio con nombre heredado" },
      { id: "b", label: "B", description: "Criterio B" },
    ];
    const data = explorerStory([machine("m1", { b: "yes" }), machine("m2", { constructor: "no", b: "no" })], criteria);
    expect(() => defineContent(storySchema, data, "demo")).toThrow(/Falta el valor del criterio «constructor» para «m1»/);

    const complete = explorerStory(
      [machine("m1", { constructor: "yes", b: "yes" }), machine("m2", { constructor: "no", b: "no" })],
      criteria,
    );
    expect(() => defineContent(storySchema, complete, "demo")).not.toThrow();
  });

  it("rejects timeline references to unknown sources", () => {
    const broken = makeStory();
    (broken.translations.es as { chapters: unknown[] }).chapters = [
      {
        ...chapter,
        blocks: [
          {
            type: "timeline",
            items: [
              { id: "t1", date: "1941", title: "T1", text: "x", sourceIds: ["s1"] },
              { id: "t2", date: "1942", title: "T2", text: "x", sourceIds: ["inexistente"] },
            ],
          },
        ],
      },
    ];
    expect(() => defineContent(storySchema, broken, "demo")).toThrow(/fuente inexistente «inexistente»/);
  });

  it("rejects lesson references to unknown course sources", () => {
    const course = {
      id: "curso",
      category: "redes",
      sources: [{ id: "s1", kind: "web", title: "Fuente" }],
      translations: {
        es: {
          status: "draft",
          slug: "curso",
          title: "Curso",
          description: "Desc",
          modules: [
            {
              id: "m",
              title: "M",
              lessons: [
                {
                  slug: "l",
                  title: "L",
                  summary: "S",
                  blocks: [{ type: "callout", tone: "fact", text: "x", sourceIds: ["s1", "fantasma"] }],
                },
              ],
            },
          ],
        },
      },
    };
    expect(() => defineContent(courseSchema, course, "curso")).toThrow(/fuente inexistente «fantasma»/);
  });

  it("registered content (pilot story, example course) still validates", () => {
    expect(() => defineContent(storySchema, stories[0], "primer-computador")).not.toThrow();
    expect(() => defineContent(courseSchema, courses[0], "redes")).not.toThrow();
  });
});

describe("pilot story historical data is unchanged", () => {
  it("keeps every explorer verdict exactly as reviewed on 2026-10-16", () => {
    const translation = stories.find((story) => story.id === "primer-computador")!.translations.es!;
    const explorer = translation.chapters
      .flatMap((chapter) => chapter.blocks)
      .find((block) => block.type === "definitionExplorer");
    expect(explorer?.type).toBe("definitionExplorer");
    if (explorer?.type !== "definitionExplorer") return;
    expect(Object.fromEntries(explorer.machines.map((machine) => [machine.id, machine.meets]))).toEqual({
      z3: { electronico: "no", programable: "yes", "proposito-general": "partial", "programa-almacenado": "no" },
      abc: { electronico: "yes", programable: "no", "proposito-general": "no", "programa-almacenado": "no" },
      colossus: { electronico: "yes", programable: "partial", "proposito-general": "no", "programa-almacenado": "no" },
      eniac: { electronico: "yes", programable: "yes", "proposito-general": "yes", "programa-almacenado": "partial" },
      "manchester-baby": {
        electronico: "yes",
        programable: "yes",
        "proposito-general": "yes",
        "programa-almacenado": "yes",
      },
    });
    expect(explorer.criteria.map((criterion) => criterion.id)).toEqual([
      "electronico",
      "programable",
      "proposito-general",
      "programa-almacenado",
    ]);
  });

  it("is still a draft", () => {
    expect(stories.find((story) => story.id === "primer-computador")!.translations.es!.status).toBe("draft");
  });
});

describe("definition explorer", () => {
  const meets = { a: "yes", b: "partial", c: "no" } as const;
  it("evaluates criteria", () => {
    expect(evaluateMachine(meets, ["a"])).toBe("yes");
    expect(evaluateMachine(meets, ["a", "b"])).toBe("partial");
    expect(evaluateMachine(meets, ["a", "c"])).toBe("no");
    expect(evaluateMachine(meets, [])).toBe("no");
  });

  it("never treats inherited properties as verdicts", () => {
    expect(verdictFor({ a: "yes" }, "constructor")).toBe("no");
    expect(verdictFor({ a: "yes" }, "toString")).toBe("no");
    // Before the fix, Object.prototype.constructor (a function) made this "yes".
    expect(evaluateMachine({ a: "yes" }, ["constructor"])).toBe("no");
    expect(evaluateMachine({ a: "yes" }, ["a", "constructor"])).toBe("no");
    // A real own "constructor" verdict still counts (built this way because TS widens
    // literal object keys named "constructor").
    const own = (value: Verdict) => Object.fromEntries([["constructor", value]]) as Record<string, Verdict>;
    expect(evaluateMachine(own("yes"), ["constructor"])).toBe("yes");
    expect(evaluateMachine(own("partial"), [])).toBe("no");
  });
});

describe("format", () => {
  it("only replaces placeholders with own values", () => {
    expect(format("{n} de {total}", { n: 1, total: 5 })).toBe("1 de 5");
    expect(format("{constructor} {toString}", {})).toBe("{constructor} {toString}");
  });
});

describe("dictionaries", () => {
  function keys(value: unknown, prefix = ""): string[] {
    if (typeof value !== "object" || value === null || Array.isArray(value)) return [prefix];
    return Object.entries(value).flatMap(([key, child]) => keys(child, `${prefix}.${key}`));
  }
  it("every locale has the same keys", () => {
    expect(keys(en).sort()).toEqual(keys(es).sort());
  });
});
