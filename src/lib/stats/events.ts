import { z } from "zod";
import { exerciseKinds, kindChoices, levels, EXAM_LENGTH } from "@/features/tools/subnetting/exercises";

/**
 * Anonymous usage counter for Syscall Tools. An event says what happened
 * (an exercise answered, an exam started or finished), never who did it: no
 * IP, cookie, identifier or free text is accepted or stored. Each event only
 * increments a few counters in a monthly hash and an all-time hash.
 */

/**
 * Network tools counted: the Swiss army knife's tools (first real use on a
 * page) and the pages that are used just by being seen (CIDR table, "my IP",
 * a port's page).
 */
export const redItems = ["subredes", "ipv6", "mac", "puertos", "conversores", "vlsm", "resumen", "cidr", "miip", "ficha", "chuletas", "preguntas"] as const;
/** Where the tool was used: inside the Swiss army knife, on its own page, or embedded in another website. */
export const redPages = ["navaja", "propia", "insertada"] as const;

export const statsEventSchema = z.discriminatedUnion("event", [
  z
    .object({
      tool: z.literal("red"),
      event: z.literal("use"),
      item: z.enum(redItems),
      page: z.enum(redPages),
    })
    .strict(),
  z
    .object({
      tool: z.literal("subnetting"),
      event: z.literal("practice"),
      kind: z.enum(exerciseKinds),
      level: z.enum(levels),
      result: z.enum(["correct", "wrong", "revealed"]),
    })
    .strict(),
  z
    .object({
      tool: z.literal("subnetting"),
      event: z.literal("exam-start"),
      kind: z.enum(kindChoices),
      level: z.enum(levels),
    })
    .strict(),
  z
    .object({
      tool: z.literal("subnetting"),
      event: z.literal("exam-done"),
      kind: z.enum(kindChoices),
      level: z.enum(levels),
      score: z.number().int().min(0).max(EXAM_LENGTH),
    })
    .strict(),
]);
export type StatsEvent = z.infer<typeof statsEventSchema>;

/** Largest request body accepted, in bytes: a valid event is far smaller. */
export const MAX_BODY_BYTES = 512;

/** "2026-12" in UTC. */
export function monthOf(date: Date): string {
  return date.toISOString().slice(0, 7);
}

export function monthKey(tool: string, month: string): string {
  return `stats:${tool}:${month}`;
}

export function totalKey(tool: string): string {
  return `stats:${tool}:total`;
}

/** Hash fields an event increments (the same in the monthly and all-time hashes). */
export function fieldsFor(event: StatsEvent, date: Date): string[] {
  const day = `day:${date.toISOString().slice(8, 10)}`;
  switch (event.event) {
    case "practice":
      return [
        "practice",
        `practice:${event.result}`,
        `practice:kind:${event.kind}`,
        `practice:kind:${event.kind}:${event.result}`,
        `practice:level:${event.level}`,
        day,
      ];
    case "exam-start":
      return ["exam:start", `exam:start:kind:${event.kind}`, `exam:start:level:${event.level}`];
    case "use":
      return ["use", `use:item:${event.item}`, `use:item:${event.item}:${event.page}`, day];
    case "exam-done":
      return [
        "exam:done",
        `exam:done:kind:${event.kind}`,
        `exam:done:level:${event.level}`,
        `exam:score:${event.score}`,
        day,
      ];
  }
}

/** Redis commands that record an event. Days only make sense per month, so they stay out of the all-time hash. */
export function commandsFor(event: StatsEvent, date: Date): string[][] {
  const fields = fieldsFor(event, date);
  const month = monthKey(event.tool, monthOf(date));
  const total = totalKey(event.tool);
  return [
    ...fields.map((field) => ["HINCRBY", month, field, "1"]),
    ...fields.filter((field) => !field.startsWith("day:")).map((field) => ["HINCRBY", total, field, "1"]),
  ];
}

/* ---------- Reading ---------- */

type Counts = Record<string, number>;

/** Turns Redis' flat HGETALL reply ([field, value, field, value…]) into numbers. */
export function parseHash(reply: unknown): Counts {
  const counts: Counts = {};
  if (!Array.isArray(reply)) return counts;
  for (let i = 0; i + 1 < reply.length; i += 2) {
    const value = Number(reply[i + 1]);
    if (typeof reply[i] === "string" && Number.isFinite(value)) counts[reply[i]] = value;
  }
  return counts;
}

/** A readable summary of one hash (a month or the all-time total). */
export function summarize(counts: Counts) {
  const get = (field: string) => counts[field] ?? 0;
  const by = (prefix: string, keys: readonly string[], suffix = "") =>
    Object.fromEntries(keys.map((key) => [key, get(`${prefix}${key}${suffix}`)]));
  const finished = get("exam:done");
  const scoreSum = Array.from({ length: EXAM_LENGTH + 1 }, (_, score) => score * get(`exam:score:${score}`)).reduce((a, b) => a + b, 0);
  return {
    practice: {
      answered: get("practice"),
      correct: get("practice:correct"),
      wrong: get("practice:wrong"),
      revealed: get("practice:revealed"),
      byKind: Object.fromEntries(
        exerciseKinds.map((kind) => [
          kind,
          { answered: get(`practice:kind:${kind}`), correct: get(`practice:kind:${kind}:correct`) },
        ]),
      ),
      byLevel: by("practice:level:", levels),
    },
    exams: {
      started: get("exam:start"),
      finished,
      averageScore: finished > 0 ? Math.round((scoreSum / finished) * 10) / 10 : null,
      scores: Object.fromEntries(Array.from({ length: EXAM_LENGTH + 1 }, (_, score) => [score, get(`exam:score:${score}`)])),
      byKind: by("exam:done:kind:", kindChoices),
      byLevel: by("exam:done:level:", levels),
    },
    days: Object.fromEntries(
      Object.entries(counts)
        .filter(([field]) => field.startsWith("day:"))
        .map(([field, value]): [string, number] => [field.slice(4), value])
        .sort(([a], [b]) => a.localeCompare(b)),
    ),
  };
}

/** Uses of each network tool, split by page (the Swiss army knife or the tool's own page). */
export function summarizeRed(counts: Counts) {
  const get = (field: string) => counts[field] ?? 0;
  return {
    total: get("use"),
    byItem: Object.fromEntries(
      redItems.map((item) => [
        item,
        {
          total: get(`use:item:${item}`),
          navaja: get(`use:item:${item}:navaja`),
          propia: get(`use:item:${item}:propia`),
          insertada: get(`use:item:${item}:insertada`),
        },
      ]),
    ) as Record<(typeof redItems)[number], { total: number; navaja: number; propia: number; insertada: number }>,
  };
}

/* ---------- Configuration ---------- */

export type StatsConfig = { url: string; token: string; readToken: string | null };

/**
 * Redis REST credentials, as the Upstash integration on Vercel names them
 * (KV_REST_API_* or UPSTASH_REDIS_REST_*). Null when missing: the counter is
 * then off and the endpoint accepts events without storing anything.
 */
export function readConfig(env: Record<string, string | undefined>): StatsConfig | null {
  const url = env.KV_REST_API_URL ?? env.UPSTASH_REDIS_REST_URL;
  const token = env.KV_REST_API_TOKEN ?? env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token || !/^https:\/\//.test(url)) return null;
  const readToken = env.STATS_READ_TOKEN && env.STATS_READ_TOKEN.length >= 16 ? env.STATS_READ_TOKEN : null;
  return { url: url.replace(/\/+$/, ""), token, readToken };
}

/** The `count` months up to and including `month` ("2026-12"), oldest first. */
export function previousMonths(month: string, count: number): string[] {
  const [year, number] = month.split("-").map(Number);
  return Array.from({ length: count }, (_, i) => {
    const date = new Date(Date.UTC(year, number - 1 - (count - 1 - i), 1));
    return date.toISOString().slice(0, 7);
  });
}

/** Month-by-month totals for the trend chart. */
export function historyEntry(month: string, counts: Record<string, number>) {
  return {
    month,
    answered: counts["practice"] ?? 0,
    correct: counts["practice:correct"] ?? 0,
    examsFinished: counts["exam:done"] ?? 0,
  };
}
