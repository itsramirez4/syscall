import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { SourcesList } from "@/components/content/SourcesList";
import { courses } from "@/content/clases";
import { stories } from "@/content/nexora";
import { getCourses } from "@/lib/content/clases";
import { withoutEditorialNotes } from "@/lib/content/editorial";
import { getStories } from "@/lib/content/nexora";
import { courseSchema, defineContent, storySchema, type Course, type Story } from "@/lib/content/schema";

/** Fictitious markers (Spanish and English): they must never reach public data or HTML. */
const CANARY = "CANARIO-NOTA-EDITORIAL-7f3a";
const CANARY_EN = "CANARY-EDITORIAL-NOTE-7f3a";
const PUBLIC_NOTE = "Nota pública para el lector.";

const fixtureStory = defineContent(
  storySchema,
  {
    id: "fixture-notas",
    category: "hardware",
    sources: [{ id: "s1", kind: "web", title: "Fuente de prueba", note: PUBLIC_NOTE, editorialNote: CANARY }],
    translations: {
      es: {
        status: "published",
        updatedAt: "2026-10-01",
        slug: "fixture-notas",
        title: "Historia de prueba",
        description: "Solo para pruebas.",
        editorialNote: CANARY,
        chapters: [{ id: "c1", title: "Capítulo", blocks: [{ type: "paragraphs", paragraphs: ["Texto."] }] }],
      },
      en: {
        status: "published",
        updatedAt: "2026-10-01",
        slug: "fixture-notes",
        title: "Test story",
        description: "Tests only.",
        editorialNote: CANARY_EN,
        chapters: [{ id: "c1", title: "Chapter", blocks: [{ type: "paragraphs", paragraphs: ["Text."] }] }],
      },
    },
  },
  "fixture-notas",
) as Story;

const fixtureCourse = defineContent(
  courseSchema,
  {
    id: "fixture-curso",
    category: "redes",
    sources: [{ id: "s1", kind: "web", title: "Fuente de prueba", editorialNote: CANARY }],
    translations: {
      es: {
        status: "published",
        slug: "fixture-curso",
        title: "Curso de prueba",
        description: "Solo para pruebas.",
        editorialNote: CANARY,
        modules: [
          {
            id: "m1",
            title: "Módulo",
            lessons: [{ slug: "l1", title: "Lección", summary: "Resumen", blocks: [{ type: "paragraphs", paragraphs: ["x"] }] }],
          },
        ],
      },
    },
  },
  "fixture-curso",
) as Course;

const render = (sources: Story["sources"], show: boolean, locale: "es" | "en" = "es") =>
  renderToStaticMarkup(
    <SourcesList
      locale={locale}
      title="Fuentes"
      emptyText="—"
      externalHint="(externo)"
      sources={sources}
      editorialNotes={{ show, label: "Nota editorial (solo vista previa)" }}
    />,
  );

describe("editorial notes never reach public data", () => {
  it("public story loader strips source and translation editorial notes", () => {
    const [entry] = getStories("es", false, [fixtureStory]);
    expect(JSON.stringify(entry)).not.toContain(CANARY);
    expect(entry.story.sources[0].note).toBe(PUBLIC_NOTE);
    expect(entry.translation.editorialNote).toBeUndefined();
  });

  it("public course loader strips editorial notes", () => {
    const [entry] = getCourses("es", false, [fixtureCourse]);
    expect(JSON.stringify(entry)).not.toContain(CANARY);
  });

  it("preview loaders keep editorial notes for authorised review", () => {
    expect(getStories("es", true, [fixtureStory])[0].story.sources[0].editorialNote).toBe(CANARY);
    expect(getCourses("es", true, [fixtureCourse])[0].translation.editorialNote).toBe(CANARY);
  });

  it("public loaders strip editorial notes in every locale (es and en)", () => {
    for (const locale of ["es", "en"] as const) {
      const [entry] = getStories(locale, false, [fixtureStory]);
      const serialized = JSON.stringify(entry);
      expect(serialized).not.toContain(CANARY);
      expect(serialized).not.toContain(CANARY_EN);
    }
  });

  it("stripping never mutates the input (sources and every translation)", () => {
    const before = structuredClone(fixtureStory);
    const stripped = withoutEditorialNotes(fixtureStory);
    expect(fixtureStory).toEqual(before);
    expect(fixtureStory.sources[0].editorialNote).toBe(CANARY);
    expect(fixtureStory.translations.es?.editorialNote).toBe(CANARY);
    expect(fixtureStory.translations.en?.editorialNote).toBe(CANARY_EN);
    expect(stripped).not.toBe(fixtureStory);
    expect(stripped.translations).not.toBe(fixtureStory.translations);
  });

  it("public HTML of the sources list contains the public note but not the editorial one", () => {
    const [entry] = getStories("es", false, [fixtureStory]);
    // Even if a page wrongly asked to show editorial notes, the data no longer has them.
    const html = render(entry.story.sources, true);
    expect(html).toContain(PUBLIC_NOTE);
    expect(html).not.toContain(CANARY);
  });

  it("sources list does not render editorial notes unless explicitly enabled", () => {
    expect(render(fixtureStory.sources, false)).not.toContain(CANARY);
  });

  it("preview HTML shows editorial notes with an explicit label", () => {
    const html = render(getStories("es", true, [fixtureStory])[0].story.sources, true);
    expect(html).toContain(CANARY);
    expect(html).toContain("Nota editorial (solo vista previa)");
  });

  it("removes editorial notes at any depth, keeping every other value intact", () => {
    // Raw object (not schema-validated): simulates a future schema that allows
    // editorialNote inside nested structures.
    const nested = {
      id: "anidada",
      sources: [{ id: "s1", title: "Fuente", note: PUBLIC_NOTE, editorialNote: CANARY }],
      translations: {
        es: {
          title: "Título",
          editorialNote: CANARY,
          chapters: [
            {
              id: "c1",
              editorialNote: CANARY,
              blocks: [
                { type: "paragraphs", paragraphs: ["Uno", "Dos"] },
                {
                  type: "definitionExplorer",
                  machines: [{ id: "m1", note: "Nota pública de máquina", editorialNote: CANARY, meets: { a: "yes" } }],
                },
              ],
            },
          ],
        },
        en: { title: "Title", chapters: [{ id: "c1", blocks: [{ type: "list", items: ["x"], editorialNote: CANARY_EN }] }] },
      },
      estimatedMinutes: 3,
      published: true,
    };
    const before = structuredClone(nested);
    const stripped = withoutEditorialNotes(nested);

    expect(JSON.stringify(stripped)).not.toMatch(/editorialNote|CANARIO|CANARY/);
    expect(stripped).toEqual({
      id: "anidada",
      sources: [{ id: "s1", title: "Fuente", note: PUBLIC_NOTE }],
      translations: {
        es: {
          title: "Título",
          chapters: [
            {
              id: "c1",
              blocks: [
                { type: "paragraphs", paragraphs: ["Uno", "Dos"] },
                { type: "definitionExplorer", machines: [{ id: "m1", note: "Nota pública de máquina", meets: { a: "yes" } }] },
              ],
            },
          ],
        },
        en: { title: "Title", chapters: [{ id: "c1", blocks: [{ type: "list", items: ["x"] }] }] },
      },
      estimatedMinutes: 3,
      published: true,
    });
    expect(Array.isArray(stripped.translations.es.chapters[0].blocks[0].paragraphs)).toBe(true);
    expect(nested).toEqual(before);
  });

  it("does not rebuild non-plain objects as plain ones", () => {
    const date = new Date("2026-10-16T00:00:00Z");
    const stripped = withoutEditorialNotes({ when: date, editorialNote: CANARY });
    expect(stripped).toEqual({ when: date });
    expect(stripped.when).toBe(date);
  });

  it("keeps a literal __proto__ key as data instead of changing the prototype", () => {
    const input = JSON.parse('{"__proto__": {"polluted": true}, "editorialNote": "x"}');
    const stripped = withoutEditorialNotes(input) as Record<string, unknown>;
    expect(Object.getPrototypeOf(stripped)).toBe(Object.prototype);
    expect(Object.hasOwn(stripped, "__proto__")).toBe(true);
    expect(({} as Record<string, unknown>).polluted).toBeUndefined();
  });

  it("registered content keeps internal notes out of the public `note` field", () => {
    const publicNotes = [...stories, ...courses].flatMap((entry) =>
      entry.sources.flatMap((source) =>
        typeof source.note === "string" ? [source.note] : Object.values(source.note ?? {}),
      ),
    );
    for (const note of publicNotes) expect(note).not.toMatch(/pendiente|pending/i);
  });

  it("sources list shows a localized note only in its own locale", () => {
    const sources: Story["sources"] = [{ id: "s1", kind: "web", title: "Fuente", note: { es: "Nota.", en: "Note." } }];
    expect(render(sources, false, "es")).toContain("Nota.");
    expect(render(sources, false, "en")).toContain("Note.");
    expect(render(sources, false, "en")).not.toContain("Nota.");
  });
});
