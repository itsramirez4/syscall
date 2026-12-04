import { describe, expect, it } from "vitest";
import { assertStoryLinksExist, getTools, getVideos } from "@/lib/content/catalog";
import { getCourses, getLesson } from "@/lib/content/clases";
import { assertRelatedStoriesExist, getRelatedStories, getStories, getStoryBySlug } from "@/lib/content/nexora";
import { buildNexoraFeed, escapeXml, feedPath } from "@/lib/content/feed";
import { assertUniqueEntries } from "@/lib/content/registry";
import {
  ContentValidationError,
  courseSchema,
  defineContent,
  storySchema,
  toolListSchema,
  type Resource,
  type Story,
  type Video,
} from "@/lib/content/schema";
import { resources } from "@/content/recursos";
import { tools } from "@/content/tools";
import { courses } from "@/content/clases";
import { stories } from "@/content/nexora";
import { isVisible } from "@/lib/content/visibility";
import { bitsValue, parseBits, placeValues, sumExpression } from "@/features/nexora/story/bits";
import { isPrime, isPrimitiveRoot, modPow } from "@/lib/math/modular";
import { initialConfiguration, run, step, tapeText, tapeWindow } from "@/features/nexora/story/turing";
import { schedule } from "@/features/nexora/story/scheduling";
import { decodeHalf, formatExact, halfSum, roundingError, toHalfBits } from "@/lib/math/half";
import { formatBits, huffmanCode } from "@/lib/math/huffman";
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
      es: { status: "published", updatedAt: "2026-10-01", slug: "demo", title: "Demo", description: "Desc", chapters: [chapter] },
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
    const draft = defineContent(
      storySchema,
      makeStory({ translations: { es: { status: "draft", slug: "demo", title: "Demo", description: "Desc", chapters: [chapter] } } }),
      "demo",
    ) as Story;
    expect(getStories("es", false, [draft])).toEqual([]);
    expect(getStoryBySlug("es", "demo", false, [draft])).toBeUndefined();
    expect(getStoryBySlug("es", "demo", true, [draft])).toBeDefined();
    // The example course is a draft.
    expect(getCourses("es", false)).toEqual([]);
    const draftVideo: Video = {
      id: "demo",
      status: "draft",
      platform: "youtube",
      url: "https://www.youtube.com/watch?v=demo",
      publishedAt: "2026-01-01",
      category: "redes",
      languages: ["es"],
      title: { es: "Demo" },
      description: { es: "Desc" },
    };
    expect(getVideos("es", false, [draftVideo])).toEqual([]);
    expect(getVideos("es", true, [draftVideo])).toHaveLength(1);
  });

  it("missing translations are not listed", () => {
    const spanishOnly = defineContent(storySchema, makeStory(), "demo") as Story;
    expect(getStories("en", true, [spanishOnly])).toEqual([]);
    expect(getStoryBySlug("en", "demo", true, [spanishOnly])).toBeUndefined();
  });

  it("every registered story exists in Spanish and English, with the same status", () => {
    for (const story of stories) {
      expect(story.translations.en, story.id).toBeDefined();
      expect(story.translations.en?.status, story.id).toBe(story.translations.es?.status);
    }
    expect(getStories("en", false)).toHaveLength(getStories("es", false).length);
    expect(getStoryBySlug("en", "first-computer", false)?.story.id).toBe("primer-computador");
    expect(getStoryBySlug("en", "primer-computador", false)).toBeUndefined();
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

  it("requires per-locale source fields in every translated locale", () => {
    const translations = {
      es: { status: "published", updatedAt: "2026-10-01", slug: "demo", title: "Demo", description: "Desc", chapters: [chapter] },
      en: { status: "published", updatedAt: "2026-10-01", slug: "demo", title: "Demo", description: "Desc", chapters: [chapter] },
    };
    const source = (publisher: unknown) => [{ id: "s1", kind: "web", title: "Source", publisher }];
    expect(() =>
      defineContent(storySchema, makeStory({ translations, sources: source({ es: "n.º 2", en: "no. 2" }) }), "demo"),
    ).not.toThrow();
    expect(() =>
      defineContent(storySchema, makeStory({ translations, sources: source({ es: "n.º 2" }) }), "demo"),
    ).toThrow(/Falta el idioma «en» en «publisher» de la fuente «s1»/);
    // A plain string is valid in every locale.
    expect(() => defineContent(storySchema, makeStory({ translations, sources: source("MIT Press") }), "demo")).not.toThrow();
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

  it("is published", () => {
    expect(stories.find((story) => story.id === "primer-computador")!.translations.es!.status).toBe("published");
  });
});

describe("bits block", () => {
  const bitsStory = (block: Record<string, unknown>) =>
    makeStory({
      translations: {
        es: {
          status: "draft",
          slug: "demo",
          title: "Demo",
          description: "Desc",
          chapters: [{ id: "c1", title: "C", blocks: [{ type: "bits", width: 4, initial: "0101", ...block }] }],
        },
      },
    });

  it("accepts patterns of the declared width", () => {
    expect(() => defineContent(storySchema, bitsStory({ presets: [{ label: "15", bits: "1111" }] }), "demo")).not.toThrow();
  });

  it("rejects patterns of another width or with other characters", () => {
    expect(() => defineContent(storySchema, bitsStory({ initial: "101" }), "demo")).toThrow(/«101» tiene 3 bits/);
    expect(() => defineContent(storySchema, bitsStory({ presets: [{ label: "x", bits: "10101" }] }), "demo")).toThrow(
      /presets/,
    );
    expect(() => defineContent(storySchema, bitsStory({ initial: "0120" }), "demo")).toThrow(/Solo puede contener 0 y 1/);
  });

  it("computes place values, value and sum", () => {
    expect(placeValues(8)).toEqual([128, 64, 32, 16, 8, 4, 2, 1]);
    const bits = parseBits("00101010");
    expect(bitsValue(bits)).toBe(42);
    expect(sumExpression(bits)).toBe("32 + 8 + 2 = 42");
    expect(sumExpression(parseBits("01000001"))).toBe("64 + 1 = 65");
    expect(sumExpression(parseBits("10000000"))).toBe("128");
    expect(sumExpression(parseBits("0000"))).toBe("0");
    expect(bitsValue(parseBits("11111111"))).toBe(255);
  });

  it("the binary story's examples match their labels", () => {
    const story = stories.find((entry) => entry.id === "por-que-binario")!;
    for (const translation of [story.translations.es!, story.translations.en!]) {
      const block = translation.chapters.flatMap((chapter) => chapter.blocks).find((b) => b.type === "bits");
      if (block?.type !== "bits") throw new Error("No bits block");
      for (const preset of block.presets ?? []) {
        const number = Number(preset.label);
        expect(bitsValue(parseBits(preset.bits)), preset.label).toBe(Number.isNaN(number) ? 65 : number);
      }
    }
  });
});

describe("key exchange block", () => {
  const exchangeStory = (block: Record<string, unknown>) =>
    makeStory({
      translations: {
        es: {
          status: "draft",
          slug: "demo",
          title: "Demo",
          description: "Desc",
          chapters: [
            {
              id: "c1",
              title: "C",
              blocks: [
                {
                  type: "keyExchange",
                  prime: 23,
                  generator: 5,
                  alice: { name: "Ana", secret: 6 },
                  bob: { name: "Bruno", secret: 15 },
                  eavesdropper: { name: "Eva" },
                  ...block,
                },
              ],
            },
          ],
        },
      },
    });

  it("modular arithmetic", () => {
    expect(modPow(5, 6, 23)).toBe(8);
    expect(modPow(5, 15, 23)).toBe(19);
    expect(modPow(5, 0, 23)).toBe(1);
    expect([2, 3, 5, 23, 997].every(isPrime)).toBe(true);
    expect([0, 1, 4, 21, 999].some(isPrime)).toBe(false);
    expect(isPrimitiveRoot(5, 23)).toBe(true);
    expect(isPrimitiveRoot(2, 23)).toBe(false); // 2^11 ≡ 1 (mod 23)
  });

  it("both parties reach the same key for every pair of secrets", () => {
    for (let a = 1; a <= 21; a++) {
      for (let b = 1; b <= 21; b++) {
        expect(modPow(modPow(5, b, 23), a, 23)).toBe(modPow(modPow(5, a, 23), b, 23));
      }
    }
  });

  it("validates prime, generator and secrets", () => {
    expect(() => defineContent(storySchema, exchangeStory({}), "demo")).not.toThrow();
    expect(() => defineContent(storySchema, exchangeStory({ prime: 21 }), "demo")).toThrow(/21 no es primo/);
    expect(() => defineContent(storySchema, exchangeStory({ generator: 2 }), "demo")).toThrow(
      /2 no es raíz primitiva de 23/,
    );
    expect(() => defineContent(storySchema, exchangeStory({ bob: { name: "Bruno", secret: 22 } }), "demo")).toThrow(
      /entre 1 y 21/,
    );
  });

  it("the public-key story uses the classic worked example in both languages", () => {
    const story = stories.find((entry) => entry.id === "clave-publica")!;
    for (const translation of [story.translations.es!, story.translations.en!]) {
      const block = translation.chapters.flatMap((chapter) => chapter.blocks).find((b) => b.type === "keyExchange");
      if (block?.type !== "keyExchange") throw new Error("No key exchange block");
      const key = modPow(modPow(block.generator, block.bob.secret, block.prime), block.alice.secret, block.prime);
      expect(key).toBe(2);
    }
  });
});

describe("turing machine block", () => {
  const increment = [
    { state: "derecha", read: "0", write: "0", move: "R", next: "derecha" },
    { state: "derecha", read: "1", write: "1", move: "R", next: "derecha" },
    { state: "derecha", read: "_", write: "_", move: "L", next: "suma" },
    { state: "suma", read: "1", write: "0", move: "L", next: "suma" },
    { state: "suma", read: "0", write: "1", move: "N", next: "fin" },
    { state: "suma", read: "_", write: "1", move: "N", next: "fin" },
  ] as const;

  const machineStory = (block: Record<string, unknown>) =>
    makeStory({
      translations: {
        es: {
          status: "draft",
          slug: "demo",
          title: "Demo",
          description: "Desc",
          chapters: [
            {
              id: "c1",
              title: "C",
              blocks: [
                { type: "turingMachine", start: "derecha", maxSteps: 50, rules: increment, inputs: [{ tape: "1011" }], ...block },
              ],
            },
          ],
        },
      },
    });

  it("adds one to a binary number and halts", () => {
    for (const [input, output] of [
      ["1011", "1100"],
      ["111", "1000"],
      ["0", "1"],
    ]) {
      const { configuration, halted } = run(increment, input, "derecha", 100);
      expect(halted, input).toBe(true);
      expect(tapeText(configuration), input).toBe(output);
      expect(configuration.state).toBe("fin");
    }
    expect(run(increment, "1011", "derecha", 100).configuration.steps).toBe(8);
  });

  it("stops at the step limit when the machine does not halt", () => {
    const seek = [
      { state: "busca", read: "0", write: "0", move: "R", next: "busca" },
      { state: "busca", read: "_", write: "_", move: "R", next: "busca" },
      { state: "busca", read: "1", write: "1", move: "N", next: "fin" },
    ] as const;
    expect(run(seek, "0001", "busca", 40)).toMatchObject({ halted: true, configuration: { steps: 4 } });
    expect(run(seek, "000", "busca", 40)).toMatchObject({ halted: false, configuration: { steps: 40 } });
  });

  it("writing a blank erases the cell, and the window is centred on the head", () => {
    const erase = [{ state: "a", read: "1", write: "_", move: "R", next: "a" }] as const;
    const { configuration } = run(erase, "11", "a", 10);
    expect(configuration.tape).toEqual({});
    expect(tapeText(configuration)).toBe("");
    expect(tapeWindow(0, 5)).toEqual([-2, -1, 0, 1, 2]);
    expect(step(erase, initialConfiguration("0", "a"))).toBeNull();
  });

  it("validates rules, start state and inputs", () => {
    expect(() => defineContent(storySchema, machineStory({}), "demo")).not.toThrow();
    expect(() =>
      defineContent(storySchema, machineStory({ rules: [...increment, { ...increment[0], write: "1" }] }), "demo"),
    ).toThrow(/Reglas duplicadas \(estado\/símbolo\): «derecha\/0»/);
    expect(() => defineContent(storySchema, machineStory({ start: "inicio" }), "demo")).toThrow(
      /El estado inicial «inicio» no tiene reglas/,
    );
    expect(() => defineContent(storySchema, machineStory({ inputs: [{ tape: "1 1" }] }), "demo")).toThrow(/sin espacios/);
    expect(() =>
      defineContent(storySchema, machineStory({ rules: [{ ...increment[0], read: "10" }] }), "demo"),
    ).toThrow(/Un solo carácter/);
  });

  it("the undecidability story's machines behave as the text says, in both languages", () => {
    const story = stories.find((entry) => entry.id === "problemas-indecidibles")!;
    for (const translation of [story.translations.es!, story.translations.en!]) {
      const machines = translation.chapters
        .flatMap((chapter) => chapter.blocks)
        .filter((block) => block.type === "turingMachine");
      expect(machines).toHaveLength(2);
      const [adder, seeker] = machines;
      if (adder.type !== "turingMachine" || seeker.type !== "turingMachine") throw new Error("Unreachable");
      expect(adder.inputs.map(({ tape }) => tapeText(run(adder.rules, tape, adder.start, adder.maxSteps).configuration))).toEqual([
        "1100",
        "1000",
        "1",
      ]);
      // The seeker halts on some inputs and runs forever on others.
      expect(seeker.inputs.map(({ tape }) => run(seeker.rules, tape, seeker.start, seeker.maxSteps).halted)).toEqual([
        true,
        false,
        true,
      ]);
    }
  });
});

describe("float bits block", () => {
  it("rounds to half precision exactly like Math.f16round", () => {
    const f16round = (Math as unknown as { f16round?: (x: number) => number }).f16round;
    const samples = [0, 0.1, 0.2, 0.3, 0.5, 1, 2049, 2050, 65504, 65519, 65520, 1e-8, 5.96e-8, 6.1e-5, -0.1, -2049];
    for (let i = 0; i < 5000; i++) samples.push((Math.random() - 0.5) * 2 ** (Math.floor(Math.random() * 40) - 25));
    for (const value of samples) {
      const half = decodeHalf(toHalfBits(value));
      const ours = half.kind === "finite" ? half.value : half.kind === "infinity" ? (half.negative ? -Infinity : Infinity) : NaN;
      if (f16round) expect(Object.is(ours, f16round(value)) || ours === f16round(value), String(value)).toBe(true);
    }
    expect(toHalfBits(0.1)).toBe(0x2e66);
    expect(toHalfBits(1)).toBe(0x3c00);
    expect(toHalfBits(65520)).toBe(0x7c00);
  });

  it("gives exact stored values and errors", () => {
    expect(formatExact(toHalfBits(0.1), ",")).toBe("0,0999755859375");
    expect(roundingError(toHalfBits(0.1), "0.1", ",")).toBe("0,0000244140625");
    expect(roundingError(toHalfBits(0.5), "0.5", ".")).toBe("0");
    expect(formatExact(toHalfBits(2049), ".")).toBe("2048");
    expect(formatExact(toHalfBits(-2.5), ".")).toBe("−2.5");
  });

  it("0.1 + 0.2 is not 0.3 in half precision either", () => {
    const { result, expected } = halfSum("0.1", "0.2");
    expect(formatExact(result, ".")).toBe("0.2998046875");
    expect(formatExact(expected, ".")).toBe("0.300048828125");
  });

  it("validates decimals and range", () => {
    const floatStory = (block: Record<string, unknown>) =>
      makeStory({
        translations: {
          es: {
            status: "draft",
            slug: "demo",
            title: "Demo",
            description: "Desc",
            chapters: [{ id: "c1", title: "C", blocks: [{ type: "floatBits", presets: [{ value: "0.1" }], ...block }] }],
          },
        },
      });
    expect(() => defineContent(storySchema, floatStory({}), "demo")).not.toThrow();
    expect(() => defineContent(storySchema, floatStory({ presets: [{ value: "0,1" }] }), "demo")).toThrow(/Número decimal con punto/);
    expect(() => defineContent(storySchema, floatStory({ presets: [{ value: "1e3" }] }), "demo")).toThrow(/Número decimal con punto/);
    expect(() => defineContent(storySchema, floatStory({ presets: [{ value: "70000" }] }), "demo")).toThrow(/Fuera del rango/);
  });
});

describe("huffman block", () => {
  it("gives Shannon's code for his example, at the entropy limit", () => {
    const result = huffmanCode("AAAABBCD");
    expect(result.symbols).toEqual([
      { symbol: "A", count: 4, code: "0" },
      { symbol: "B", count: 2, code: "10" },
      { symbol: "C", count: 1, code: "110" },
      { symbol: "D", count: 1, code: "111" },
    ]);
    expect(result.huffmanBits).toBe(14);
    expect(result.entropy).toBe(1.75);
    expect(result.fixedWidth).toBe(2);
    expect(result.fixedBits).toBe(16);
    expect(result.plainBits).toBe(64);
    expect(result.encoded.join("")).toHaveLength(14);
  });

  it("handles uniform, single-symbol, empty and non-ASCII messages", () => {
    expect(huffmanCode("ABCDEFGH").huffmanBits).toBe(24);
    const single = huffmanCode("AAAAAAAA");
    expect(single.symbols).toEqual([{ symbol: "A", count: 8, code: "0" }]);
    expect(single.entropy).toBe(0);
    expect(Object.is(single.entropy, -0)).toBe(false);
    expect(single.huffmanBits).toBe(8);
    expect(huffmanCode("").length).toBe(0);
    // Code points, not UTF-16 units.
    expect(huffmanCode("ñ😀ñ").symbols.map((entry) => entry.symbol)).toEqual(["ñ", "😀"]);
    expect(formatBits(161.5, ",")).toBe("161,5");
    expect(formatBits(14, ".")).toBe("14");
    expect(formatBits(10 / 3, ",")).toBe("3,33");
  });

  it("builds prefix-free codes that decode back and stay within one bit of the entropy", () => {
    const messages = ["tres tristes tigres tragaban trigo en un trigal", "she sells sea shells by the sea shore", "abracadabra"];
    for (let i = 0; i < 200; i++) {
      messages.push(Array.from({ length: 1 + (i % 60) }, (_, j) => "abcdefg "[(i * 7 + j * j) % (2 + (i % 7))]).join(""));
    }
    for (const message of messages) {
      const result = huffmanCode(message);
      const codes = result.symbols.map((entry) => entry.code);
      for (const a of codes) for (const b of codes) if (a !== b) expect(b.startsWith(a), message).toBe(false);
      const bySymbol = new Map(result.symbols.map((entry) => [entry.code, entry.symbol]));
      let decoded = "";
      let buffer = "";
      for (const bit of result.encoded.join("")) {
        buffer += bit;
        if (bySymbol.has(buffer)) {
          decoded += bySymbol.get(buffer);
          buffer = "";
        }
      }
      expect(decoded, message).toBe(message);
      const lowerBound = result.entropy * result.length;
      expect(result.huffmanBits, message).toBeGreaterThanOrEqual(lowerBound - 1e-9);
      expect(result.huffmanBits, message).toBeLessThan(lowerBound + result.length + 1e-9);
      expect(result.huffmanBits, message).toBeLessThanOrEqual(result.fixedBits);
    }
  });

  it("validates presets", () => {
    const huffmanStory = (block: Record<string, unknown>) =>
      makeStory({
        translations: {
          es: {
            status: "draft",
            slug: "demo",
            title: "Demo",
            description: "Desc",
            chapters: [{ id: "c1", title: "C", blocks: [{ type: "huffman", presets: [{ text: "AAAB" }], ...block }] }],
          },
        },
      });
    expect(() => defineContent(storySchema, huffmanStory({}), "demo")).not.toThrow();
    expect(() => defineContent(storySchema, huffmanStory({ presets: [] }), "demo")).toThrow();
    expect(() => defineContent(storySchema, huffmanStory({ presets: [{ text: "" }] }), "demo")).toThrow();
    expect(() => defineContent(storySchema, huffmanStory({ presets: [{ text: "a\nb" }] }), "demo")).toThrow(/Una sola línea/);
    expect(() => defineContent(storySchema, huffmanStory({ presets: [{ text: "a".repeat(121) }] }), "demo")).toThrow(/Máximo 120/);
    // 120 emoji are 240 UTF-16 units but 120 characters.
    expect(() => defineContent(storySchema, huffmanStory({ presets: [{ text: "😀".repeat(120) }] }), "demo")).not.toThrow();
  });

  it("the information story's examples match what its text says, in both languages", () => {
    const story = stories.find((entry) => entry.id === "cuanto-pesa-un-mensaje")!;
    const presetsOf = (locale: "es" | "en") =>
      story.translations[locale]!.chapters.flatMap((chapter) => chapter.blocks).flatMap((block) =>
        block.type === "huffman" ? block.presets.map((preset) => preset.text) : [],
      );
    expect(presetsOf("es").slice(0, 3)).toEqual(["AAAABBCD", "ABCDEFGH", "AAAAAAAA"]);
    expect(presetsOf("en").slice(0, 3)).toEqual(["AAAABBCD", "ABCDEFGH", "AAAAAAAA"]);
    const es = huffmanCode(presetsOf("es")[3]);
    expect([es.plainBits, es.huffmanBits, formatBits(es.entropy * es.length, ",")]).toEqual([376, 164, "161,5"]);
    const en = huffmanCode(presetsOf("en")[3]);
    expect([en.plainBits, en.huffmanBits, formatBits(en.entropy * en.length, ".")]).toEqual([296, 114, "111.45"]);
  });
});

describe("scheduler block", () => {
  const processes = [
    { name: "A", program: "cccc" },
    { name: "B", program: "csc" },
  ];

  it("takes turns, blocks on system calls and wakes processes up", () => {
    const result = schedule(processes, 2, 2);
    const row = (index: number) =>
      result.ticks.map((tick) => ({ user: "#", kernel: "K", ready: ".", blocked: "~", done: " " })[tick.states[index]]).join("");
    expect(row(0)).toBe("##..## ");
    expect(row(1)).toBe("..#K~~#");
    expect(result.ticks.map((tick) => tick.cpu)).toEqual([0, 0, 1, 1, 0, 0, 1]);
    expect(result.ticks[3].events).toEqual([{ kind: "syscall", process: 1 }]);
    expect(result.ticks[5].events).toEqual([
      { kind: "exit", process: 0 },
      { kind: "wake", process: 1 },
    ]);
    expect(result.firstRun).toEqual([1, 3]);
    expect(result.finished).toEqual([6, 7]);
    expect(result.idle).toBe(0);
    expect(result.sequential).toBe(4 + 1 + 3 + 1);
  });

  it("leaves the CPU idle when everyone waits, and keeps it for a process alone", () => {
    const waiting = schedule([{ name: "A", program: "sc" }, { name: "B", program: "sc" }], 4, 3);
    expect(waiting.idle).toBeGreaterThan(0);
    expect(waiting.ticks.some((tick) => tick.events.some((event) => event.kind === "idle"))).toBe(true);
    const alone = schedule([{ name: "A", program: "cccc" }, { name: "B", program: "c" }], 1, 1);
    // Once B has finished, A keeps the CPU turn after turn without "preempt" events.
    expect(alone.ticks.slice(2).flatMap((tick) => tick.events.map((event) => event.kind))).toEqual(["run", "run", "exit"]);
  });

  it("every step of every program runs exactly once, whatever the turn", () => {
    const programs = [
      { name: "A", program: "cccccccc" },
      { name: "B", program: "cscscsc" },
      { name: "C", program: "ccsccsc" },
    ];
    for (const quantum of [1, 2, 3, 5, 8]) {
      for (const io of [1, 3, 8]) {
        const result = schedule(programs, quantum, io);
        programs.forEach((process, index) => {
          const used = result.ticks.filter((tick) => tick.cpu === index);
          expect(used.length).toBe(process.program.length);
          expect(used.filter((tick) => tick.states[index] === "kernel").length).toBe([...process.program].filter((s) => s === "s").length);
        });
        // One process on the CPU at most, and no tick lost when someone is ready.
        for (const tick of result.ticks) {
          const active = tick.states.filter((state) => state === "user" || state === "kernel").length;
          expect(active).toBe(tick.cpu === null ? 0 : 1);
          if (tick.cpu === null) expect(tick.states).not.toContain("ready");
        }
      }
    }
  });

  it("validates programs, turns and names", () => {
    const schedulerStory = (block: Record<string, unknown>) =>
      makeStory({
        translations: {
          es: {
            status: "draft",
            slug: "demo",
            title: "Demo",
            description: "Desc",
            chapters: [
              { id: "c1", title: "C", blocks: [{ type: "scheduler", quanta: [2], ioTicks: 3, processes, ...block }] },
            ],
          },
        },
      });
    expect(() => defineContent(storySchema, schedulerStory({}), "demo")).not.toThrow();
    expect(() => defineContent(storySchema, schedulerStory({ processes: [{ name: "A", program: "cs" }, processes[1]] }), "demo")).toThrow(/terminando en «c»/);
    expect(() => defineContent(storySchema, schedulerStory({ processes: [{ name: "A", program: "cxc" }, processes[1]] }), "demo")).toThrow(/terminando en «c»/);
    expect(() => defineContent(storySchema, schedulerStory({ processes: [processes[0]] }), "demo")).toThrow();
    expect(() => defineContent(storySchema, schedulerStory({ processes: [processes[0], { ...processes[1], name: "A" }] }), "demo")).toThrow(/Nombres de proceso repetidos: «A»/);
    expect(() => defineContent(storySchema, schedulerStory({ quanta: [2, 2] }), "demo")).toThrow(/Turnos repetidos/);
    expect(() => defineContent(storySchema, schedulerStory({ quanta: [9] }), "demo")).toThrow();
  });

  it("the system-call story's example matches what its text says, in both languages", () => {
    const story = stories.find((entry) => entry.id === "llamadas-al-sistema")!;
    for (const locale of ["es", "en"] as const) {
      const block = story.translations[locale]!.chapters.flatMap((chapter) => chapter.blocks).find((entry) => entry.type === "scheduler");
      if (block?.type !== "scheduler") throw new Error("Missing scheduler block");
      expect(block.quanta).toEqual([2, 1, 8]);
      const two = schedule(block.processes, 2, block.ioTicks);
      expect([two.ticks.length, two.sequential]).toEqual([24, 37]);
      expect(schedule(block.processes, 8, block.ioTicks).firstRun[1]).toBe(9);
      expect(schedule(block.processes, 1, block.ioTicks).firstRun[1]).toBe(2);
    }
  });
});

describe("published stories", () => {
  it("are listed in the public catalog", () => {
    expect(getStories("es", false).map((entry) => entry.translation.slug)).toEqual([
      "primer-computador",
      "quien-invento-internet",
      "ada-lovelace-primera-programadora",
      "por-que-binario",
      "clave-publica",
      "problemas-imposibles",
      "puede-pensar-una-maquina",
      "coma-flotante",
      "cuanto-pesa-un-mensaje",
      "llamadas-al-sistema",
    ]);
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

describe("related stories", () => {
  function story(id: string, category: string, extra: Record<string, unknown> = {}) {
    const translation = { status: "published", updatedAt: "2026-10-01", slug: id, title: id, description: "Desc", chapters: [chapter] };
    return defineContent(
      storySchema,
      makeStory({ id, category, translations: { es: translation, en: { ...translation, slug: `${id}-en` } }, ...extra }),
      id,
    ) as Story;
  }
  const catalog = [
    story("a", "hardware", { related: ["e"] }),
    story("b", "redes"),
    story("c", "hardware"),
    story("d", "ia"),
    story("e", "ia"),
  ];
  const entryFor = (id: string, source = catalog) => getStories("es", false, source).find((entry) => entry.story.id === id)!;
  const ids = (entries: { story: Story }[]) => entries.map((entry) => entry.story.id);

  it("puts the editor's picks first, then the same category, then the catalog after the story", () => {
    expect(ids(getRelatedStories(entryFor("a"), 3, false, catalog))).toEqual(["e", "c", "b"]);
    // No picks: same category (wrapping around the catalog), then the stories that follow.
    expect(ids(getRelatedStories(entryFor("c"), 3, false, catalog))).toEqual(["a", "d", "e"]);
    expect(ids(getRelatedStories(entryFor("e"), 4, false, catalog))).toEqual(["d", "a", "b", "c"]);
  });

  it("never suggests the story itself or one not visible in that locale", () => {
    const hidden = story("e", "ia", { translations: { es: { status: "draft", slug: "e", title: "e", description: "Desc", chapters: [chapter] } } });
    const source = [...catalog.slice(0, 4), hidden];
    const related = getRelatedStories(entryFor("a", source), 10, false, source);
    expect(ids(related)).toEqual(["c", "b", "d"]);
    expect(related.every((entry) => entry.locale === "es")).toBe(true);
  });

  it("rejects self-references, duplicates, more than three picks and unknown ids", () => {
    expect(() => story("a", "hardware", { related: ["a"] })).toThrow(/consigo misma/);
    expect(() => story("a", "hardware", { related: ["b", "b"] })).toThrow(/duplicada «b»/);
    expect(() => story("a", "hardware", { related: ["b", "c", "d", "e"] })).toThrow(/Máximo tres/);
    expect(() => assertRelatedStoriesExist([story("a", "hardware", { related: ["zz"] })])).toThrow(
      /«a» relaciona una historia que no existe: «zz»/,
    );
  });

  it("videos and resources can only link to registered stories", () => {
    const resource: Resource = {
      id: "doc",
      status: "published",
      type: "original",
      category: "redes",
      language: "en",
      title: "Doc",
      description: { es: "Desc" },
      source: "Fuente",
      url: "https://example.org/doc",
      relatedStoryId: "zz",
    };
    expect(() => assertStoryLinksExist([], [resource], [story("a", "hardware")])).toThrow(
      /«doc» enlaza una historia que no existe: «zz»/,
    );
    expect(() => assertStoryLinksExist([], [{ ...resource, relatedStoryId: "a" }], [story("a", "hardware")])).not.toThrow();
  });

  it("every resource links to a story and is described only in Spanish", () => {
    const storyIds = new Set(stories.map((entry) => entry.id));
    for (const resource of resources) {
      expect(storyIds.has(resource.relatedStoryId ?? ""), resource.id).toBe(true);
      expect(Object.keys(resource.description), resource.id).toEqual(["es"]);
    }
  });

  it("every published story suggests three stories in each of its languages", () => {
    for (const locale of ["es", "en"] as const) {
      for (const entry of getStories(locale, false)) {
        const related = getRelatedStories(entry, 3, false);
        expect(related, entry.story.id).toHaveLength(3);
        expect(ids(related).slice(0, entry.story.related?.length ?? 0), entry.story.id).toEqual(entry.story.related ?? []);
      }
    }
  });
});

describe("nexora feed", () => {
  function story(id: string, updatedAt: string, extra: Record<string, unknown> = {}) {
    return defineContent(
      storySchema,
      makeStory({
        id,
        translations: {
          es: { status: "published", updatedAt, slug: id, title: `Título de ${id}`, description: "Desc", chapters: [chapter] },
        },
        ...extra,
      }),
      id,
    ) as Story;
  }

  it("lists stories newest first, with absolute links and dated entries", () => {
    const source = [story("vieja", "2026-01-02"), story("nueva", "2026-03-04"), story("media", "2026-02-03")];
    const xml = buildNexoraFeed("es", getStories("es", false, source), es);
    expect([...xml.matchAll(/<entry>\s*<id>[^<]*\/nexora\/([a-z-]+)<\/id>/g)].map((match) => match[1])).toEqual([
      "nueva",
      "media",
      "vieja",
    ]);
    expect(xml).toMatch(/^<\?xml version="1.0" encoding="utf-8"\?>\n<feed xmlns="http:\/\/www.w3.org\/2005\/Atom" xml:lang="es">/);
    expect(xml).toContain("<updated>2026-03-04T00:00:00Z</updated>");
    expect(xml).toMatch(/<link rel="self" type="application\/atom\+xml" href="https?:\/\/[^"]+\/feed.xml"\/>/);
    expect(xml).toContain(`label="${es.categories.hardware}"`);
  });

  it("escapes XML and uses the English paths and labels", () => {
    const tricky = story("x", "2026-01-01", {
      translations: {
        en: { status: "published", updatedAt: "2026-01-01", slug: "x-en", title: "A < B & \"C\"", description: "It's <b>", chapters: [chapter] },
      },
    });
    const xml = buildNexoraFeed("en", getStories("en", false, [tricky]), en);
    expect(xml).toContain("<title>A &lt; B &amp; &quot;C&quot;</title>");
    expect(xml).toContain("<summary>It&apos;s &lt;b&gt;</summary>");
    expect(xml).toMatch(/\/en\/nexora\/x-en<\/id>/);
    expect(xml).toMatch(/\/en\/feed.xml"\/>/);
    expect(escapeXml("<&>")).toBe("&lt;&amp;&gt;");
  });

  it("requires updatedAt on published stories, not on drafts", () => {
    const missing = { status: "published", slug: "demo", title: "Demo", description: "Desc", chapters: [chapter] };
    expect(() => defineContent(storySchema, makeStory({ translations: { es: missing } }), "demo")).toThrow(/updatedAt/);
    expect(() => defineContent(storySchema, makeStory({ translations: { es: { ...missing, status: "draft" } } }), "demo")).not.toThrow();
  });

  it("feed paths follow the locale prefix", () => {
    expect(feedPath("es")).toBe("/feed.xml");
    expect(feedPath("en")).toBe("/en/feed.xml");
  });
});

describe("syscall tools", () => {
  const base = {
    status: "published",
    availability: "proximamente",
    type: "practica",
    category: "redes",
    audience: "estudiantes",
    glyph: "/24",
    title: { es: "Herramienta" },
    description: { es: "Descripción." },
  };

  it("needs a url once a tool can be used, and none before", () => {
    expect(() => defineContent(toolListSchema, [{ ...base, id: "a" }], "tools")).not.toThrow();
    expect(() => defineContent(toolListSchema, [{ ...base, id: "a", availability: "disponible" }], "tools")).toThrow(/url/);
    expect(() => defineContent(toolListSchema, [{ ...base, id: "a", url: "/tools/a" }], "tools")).toThrow(/url/);
    expect(() =>
      defineContent(toolListSchema, [{ ...base, id: "a", availability: "beta", url: "/tools/a" }], "tools"),
    ).not.toThrow();
  });

  it("rejects duplicated ids", () => {
    expect(() => defineContent(toolListSchema, [{ ...base, id: "a" }, { ...base, id: "a" }], "tools")).toThrow(/«a»/);
  });

  it("lists available tools first, keeps content order and hides drafts and untranslated tools", () => {
    const source = defineContent(
      toolListSchema,
      [
        { ...base, id: "soon-1" },
        { ...base, id: "ready", availability: "disponible", url: "/tools/ready" },
        { ...base, id: "draft", status: "draft" },
        { ...base, id: "soon-2" },
        { ...base, id: "beta", availability: "beta", url: "/tools/beta" },
        { ...base, id: "english-only", title: { en: "Tool" }, description: { en: "Text." } },
      ],
      "tools",
    );
    expect(getTools("es", false, source).map((tool) => tool.id)).toEqual(["ready", "beta", "soon-1", "soon-2"]);
    expect(getTools("es", true, source).map((tool) => tool.id)).toContain("draft");
    expect(getTools("en", false, source).map((tool) => tool.id)).toEqual(["english-only"]);
  });

  it("the published catalog is valid and in Spanish", () => {
    expect(tools.length).toBeGreaterThan(0);
    expect(getTools("es", false)).toHaveLength(tools.filter((tool) => tool.status === "published").length);
  });
});

describe("course static params", async () => {
  const { courseStaticParams, flattenLessons, getCourses, lessonStaticParams } = await import("@/lib/content/clases");

  it("lists every visible course and every lesson with its course, the same for any locale", () => {
    const courses = getCourses("es");
    expect(courseStaticParams()).toEqual(courses.map((entry) => ({ curso: entry.translation.slug })));
    expect(lessonStaticParams()).toEqual(
      courses.flatMap((entry) => flattenLessons(entry.translation).map((item) => ({ curso: entry.translation.slug, leccion: item.lesson.slug }))),
    );
  });

  it("includes drafts only in preview", () => {
    const preview = getCourses("es", true);
    expect(preview.length).toBeGreaterThan(0);
    expect(getCourses("es", false).every((entry) => entry.translation.status !== "draft")).toBe(true);
  });
});
