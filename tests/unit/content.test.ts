import { describe, expect, it } from "vitest";
import { getResources, getVideos } from "@/lib/content/catalog";
import { getCourses, getLesson } from "@/lib/content/clases";
import { getStories, getStoryBySlug } from "@/lib/content/nexora";
import { assertUniqueEntries } from "@/lib/content/registry";
import { ContentValidationError, defineContent, storySchema, type Story } from "@/lib/content/schema";
import { isVisible } from "@/lib/content/visibility";
import { evaluateMachine } from "@/features/nexora/story/explorer";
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

describe("definition explorer", () => {
  const meets = { a: "yes", b: "partial", c: "no" } as const;
  it("evaluates criteria", () => {
    expect(evaluateMachine(meets, ["a"])).toBe("yes");
    expect(evaluateMachine(meets, ["a", "b"])).toBe("partial");
    expect(evaluateMachine(meets, ["a", "c"])).toBe("no");
    expect(evaluateMachine(meets, [])).toBe("no");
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
