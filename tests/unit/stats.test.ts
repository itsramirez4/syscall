import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { GET, POST } from "@/app/api/stats/route";
import { commandsFor, fieldsFor, parseHash, previousMonths, readConfig, statsEventSchema, summarize, type StatsEvent } from "@/lib/stats/events";

/* A tiny in-memory Redis that speaks the Upstash REST pipeline protocol. */
function fakeRedis() {
  const hashes = new Map<string, Map<string, number>>();
  const calls: string[][][] = [];
  const fetchMock = vi.fn(async (url: string, init: RequestInit) => {
    expect(url).toBe("https://redis.example.com/pipeline");
    expect((init.headers as Record<string, string>).Authorization).toBe("Bearer redis-token");
    const commands = JSON.parse(String(init.body)) as string[][];
    calls.push(commands);
    const results = commands.map(([command, key, field, by]) => {
      const hash = hashes.get(key) ?? new Map<string, number>();
      hashes.set(key, hash);
      if (command === "HINCRBY") {
        hash.set(field, (hash.get(field) ?? 0) + Number(by));
        return { result: hash.get(field) };
      }
      if (command === "HGETALL") return { result: [...hash.entries()].flatMap(([f, v]) => [f, String(v)]) };
      return { error: `unknown command ${command}` };
    });
    return new Response(JSON.stringify(results), { status: 200 });
  });
  return { hashes, calls, fetchMock };
}

const site = "https://syscall.example";
const post = (body: unknown, headers: Record<string, string> = { origin: site }) =>
  POST(new Request(`${site}/api/stats`, { method: "POST", headers: { "content-type": "application/json", ...headers }, body: typeof body === "string" ? body : JSON.stringify(body) }));

const practice: StatsEvent = { tool: "subnetting", event: "practice", kind: "vlsm", level: "medio", result: "correct" };

describe("stats events", () => {
  it("accepts only the closed list of events, with nothing about the visitor", () => {
    expect(statsEventSchema.safeParse(practice).success).toBe(true);
    expect(statsEventSchema.safeParse({ tool: "subnetting", event: "exam-done", kind: "mezcla", level: "facil", score: 10 }).success).toBe(true);
    for (const bad of [
      { ...practice, kind: "hack" },
      { ...practice, level: "imposible" },
      { ...practice, result: "maybe" },
      { ...practice, userId: "abc" }, // no extra fields, ever
      { ...practice, tool: "otra" },
      { tool: "subnetting", event: "exam-done", kind: "mezcla", level: "facil", score: 11 },
      { tool: "subnetting", event: "exam-done", kind: "mezcla", level: "facil", score: 2.5 },
      { tool: "subnetting", event: "exam-start", kind: "mezcla", level: "facil", score: 3 },
      "hola",
      null,
    ]) {
      expect(statsEventSchema.safeParse(bad).success, JSON.stringify(bad)).toBe(false);
    }
  });

  it("increments monthly and all-time counters (days only monthly)", () => {
    const date = new Date("2026-12-03T10:00:00Z");
    expect(fieldsFor(practice, date)).toEqual([
      "practice",
      "practice:correct",
      "practice:kind:vlsm",
      "practice:kind:vlsm:correct",
      "practice:level:medio",
      "day:03",
    ]);
    const commands = commandsFor(practice, date);
    expect(commands.filter(([, key]) => key === "stats:subnetting:2026-12")).toHaveLength(6);
    expect(commands.filter(([, key]) => key === "stats:subnetting:total")).toHaveLength(5);
    expect(commands.every(([command, , , by]) => command === "HINCRBY" && by === "1")).toBe(true);
  });

  it("summarizes counts, with the average exam score", () => {
    const summary = summarize(
      parseHash(["practice", "3", "practice:correct", "2", "practice:kind:vlsm", "3", "practice:kind:vlsm:correct", "2", "exam:done", "2", "exam:score:7", "1", "exam:score:10", "1", "day:03", "5", "day:01", "1"]),
    );
    expect(summary.practice.answered).toBe(3);
    expect(summary.practice.byKind.vlsm).toEqual({ answered: 3, correct: 2 });
    expect(summary.exams.averageScore).toBe(8.5);
    expect(Object.keys(summary.days)).toEqual(["01", "03"]);
    expect(summarize({}).exams.averageScore).toBeNull();
    expect(parseHash("nonsense")).toEqual({});
  });

  it("lists the previous months across year boundaries", () => {
    expect(previousMonths("2026-02", 4)).toEqual(["2025-11", "2025-12", "2026-01", "2026-02"]);
    expect(previousMonths("2026-12", 1)).toEqual(["2026-12"]);
  });

  it("reads Vercel's Upstash variables and requires a long read token", () => {
    expect(readConfig({})).toBeNull();
    expect(readConfig({ KV_REST_API_URL: "http://insecure", KV_REST_API_TOKEN: "t" })).toBeNull();
    expect(readConfig({ UPSTASH_REDIS_REST_URL: "https://r.example/", UPSTASH_REDIS_REST_TOKEN: "t" })).toEqual({ url: "https://r.example", token: "t", readToken: null });
    expect(readConfig({ KV_REST_API_URL: "https://r", KV_REST_API_TOKEN: "t", STATS_READ_TOKEN: "short" })?.readToken).toBeNull();
    expect(readConfig({ KV_REST_API_URL: "https://r", KV_REST_API_TOKEN: "t", STATS_READ_TOKEN: "a-long-enough-token" })?.readToken).toBe("a-long-enough-token");
  });
});

describe("/api/stats", () => {
  let redis: ReturnType<typeof fakeRedis>;
  beforeEach(() => {
    redis = fakeRedis();
    vi.stubGlobal("fetch", redis.fetchMock);
    vi.stubEnv("KV_REST_API_URL", "https://redis.example.com");
    vi.stubEnv("KV_REST_API_TOKEN", "redis-token");
    vi.stubEnv("STATS_READ_TOKEN", "read-token-0123456789");
  });
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
  });

  it("records valid events and reads them back with the token", async () => {
    expect((await post(practice)).status).toBe(204);
    expect((await post({ ...practice, result: "wrong" })).status).toBe(204);
    expect((await post({ tool: "subnetting", event: "exam-start", kind: "mezcla", level: "dificil" })).status).toBe(204);
    expect((await post({ tool: "subnetting", event: "exam-done", kind: "mezcla", level: "dificil", score: 8 })).status).toBe(204);

    const response = await GET(new Request(`${site}/api/stats`, { headers: { authorization: "Bearer read-token-0123456789" } }));
    expect(response.status).toBe(200);
    expect(response.headers.get("cache-control")).toBe("no-store");
    const data = await response.json();
    expect(data.monthCounts.practice).toMatchObject({ answered: 2, correct: 1, wrong: 1 });
    expect(data.monthCounts.practice.byKind.vlsm).toEqual({ answered: 2, correct: 1 });
    expect(data.allTime.exams).toMatchObject({ started: 1, finished: 1, averageScore: 8 });
    expect(data.allTime.exams.byKind.mezcla).toBe(1);
    expect(Object.values(data.monthCounts.days)).toEqual([3]);
    expect(data.history).toHaveLength(6);
    expect(data.history.at(-1)).toEqual({ month: data.month, answered: 2, correct: 1, examsFinished: 1 });
    expect(data.history.slice(0, 5).every((entry: { answered: number }) => entry.answered === 0)).toBe(true);
    // Nothing but counters was ever written.
    for (const hash of redis.hashes.values()) for (const field of hash.keys()) expect(field).toMatch(/^(practice|exam|day)[:a-z0-9-]*$/);
  });

  it("rejects other sites, bad bodies and oversized requests without touching Redis", async () => {
    expect((await post(practice, {})).status).toBe(403);
    expect((await post(practice, { origin: "https://evil.example" })).status).toBe(403);
    expect((await post("{not json")).status).toBe(400);
    expect((await post({ ...practice, kind: "x" })).status).toBe(400);
    expect((await post({ ...practice, note: "a".repeat(600) })).status).toBe(413);
    expect(redis.fetchMock).not.toHaveBeenCalled();
  });

  it("keeps the counts private", async () => {
    expect((await GET(new Request(`${site}/api/stats`))).status).toBe(401);
    expect((await GET(new Request(`${site}/api/stats?token=wrong-token-0123456789`))).status).toBe(401);
    expect((await GET(new Request(`${site}/api/stats?token=read-token-0123456789&month=2026-12`))).status).toBe(200);
    vi.stubEnv("STATS_READ_TOKEN", "");
    expect((await GET(new Request(`${site}/api/stats?token=`))).status).toBe(404);
  });

  it("answers 204 even when the counter is off or Redis fails", async () => {
    vi.stubEnv("KV_REST_API_URL", "");
    expect((await post(practice)).status).toBe(204);
    expect(redis.fetchMock).not.toHaveBeenCalled();
    vi.stubEnv("KV_REST_API_URL", "https://redis.example.com");
    vi.stubGlobal("fetch", vi.fn(async () => new Response("down", { status: 500 })));
    const errors = vi.spyOn(console, "error").mockImplementation(() => {});
    expect((await post(practice)).status).toBe(204);
    expect(errors).toHaveBeenCalledOnce();
  });
});

describe("network tools usage", () => {
  const date = new Date("2026-12-04T10:00:00Z");

  it("accepts only the closed list of tools and pages, nothing else", async () => {
    const { statsEventSchema } = await import("@/lib/stats/events");
    expect(statsEventSchema.safeParse({ tool: "red", event: "use", item: "ipv6", page: "propia" }).success).toBe(true);
    expect(statsEventSchema.safeParse({ tool: "red", event: "use", item: "ipv6", page: "otra" }).success).toBe(false);
    expect(statsEventSchema.safeParse({ tool: "red", event: "use", item: "dns", page: "navaja" }).success).toBe(false);
    expect(statsEventSchema.safeParse({ tool: "red", event: "use", item: "mac", page: "navaja", ip: "1.2.3.4" }).success).toBe(false);
  });

  it("increments monthly and all-time counters under its own key", async () => {
    const { commandsFor } = await import("@/lib/stats/events");
    expect(commandsFor({ tool: "red", event: "use", item: "mac", page: "navaja" }, date)).toEqual([
      ["HINCRBY", "stats:red:2026-12", "use", "1"],
      ["HINCRBY", "stats:red:2026-12", "use:item:mac", "1"],
      ["HINCRBY", "stats:red:2026-12", "use:item:mac:navaja", "1"],
      ["HINCRBY", "stats:red:2026-12", "day:04", "1"],
      ["HINCRBY", "stats:red:total", "use", "1"],
      ["HINCRBY", "stats:red:total", "use:item:mac", "1"],
      ["HINCRBY", "stats:red:total", "use:item:mac:navaja", "1"],
    ]);
  });

  it("summarises uses per tool and page", async () => {
    const { summarizeRed } = await import("@/lib/stats/events");
    const summary = summarizeRed({ use: 5, "use:item:mac": 3, "use:item:mac:navaja": 1, "use:item:mac:propia": 2, "use:item:cidr": 2, "use:item:cidr:propia": 2 });
    expect(summary.total).toBe(5);
    expect(summary.byItem.mac).toEqual({ total: 3, navaja: 1, propia: 2, insertada: 0 });
    expect(summary.byItem.cidr).toEqual({ total: 2, navaja: 0, propia: 2, insertada: 0 });
    expect(summary.byItem.ipv6).toEqual({ total: 0, navaja: 0, propia: 0, insertada: 0 });
  });
});
