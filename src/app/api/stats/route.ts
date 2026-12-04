import { timingSafeEqual } from "node:crypto";
import {
  MAX_BODY_BYTES,
  commandsFor,
  historyEntry,
  monthKey,
  monthOf,
  parseHash,
  previousMonths,
  readConfig,
  statsEventSchema,
  summarize,
  summarizeRed,
  totalKey,
} from "@/lib/stats/events";

/**
 * Anonymous usage counter for Syscall Tools.
 *
 * POST: records one event (validated against a closed list) as counter
 * increments. Nothing about the visitor is read or stored: no IP, cookie or
 * identifier. Always answers 204 for a valid event, even when the counter is
 * off or Redis fails: the page never depends on it.
 *
 * GET ?month=YYYY-MM: the counts for a month, all time and the six months up
 * to it, only with
 * `Authorization: Bearer <STATS_READ_TOKEN>` (or `?token=` from a browser).
 */

export const dynamic = "force-dynamic";

/** Months in the trend returned by GET, the requested one included. */
const HISTORY_MONTHS = 6;

const noStore = { "Cache-Control": "no-store" };

async function redis(config: { url: string; token: string }, commands: string[][]): Promise<unknown[]> {
  const response = await fetch(`${config.url}/pipeline`, {
    method: "POST",
    headers: { Authorization: `Bearer ${config.token}`, "Content-Type": "application/json" },
    body: JSON.stringify(commands),
    cache: "no-store",
    signal: AbortSignal.timeout(3000),
  });
  if (!response.ok) throw new Error(`Redis answered ${response.status}`);
  const replies = (await response.json()) as Array<{ result?: unknown; error?: string }>;
  return replies.map((reply) => {
    if (reply.error) throw new Error(reply.error);
    return reply.result;
  });
}

/** Only pages of this site may send events (browsers always send Origin on POST). */
function sameOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return false;
  try {
    return new URL(origin).host === new URL(request.url).host || new URL(origin).host === request.headers.get("host");
  } catch {
    return false;
  }
}

export async function POST(request: Request) {
  if (!sameOrigin(request)) return new Response(null, { status: 403, headers: noStore });
  const length = Number(request.headers.get("content-length") ?? "0");
  if (length > MAX_BODY_BYTES) return new Response(null, { status: 413, headers: noStore });

  const text = await request.text();
  if (text.length > MAX_BODY_BYTES) return new Response(null, { status: 413, headers: noStore });
  let body: unknown;
  try {
    body = JSON.parse(text);
  } catch {
    return new Response(null, { status: 400, headers: noStore });
  }
  const parsed = statsEventSchema.safeParse(body);
  if (!parsed.success) return new Response(null, { status: 400, headers: noStore });

  const config = readConfig(process.env);
  if (config) {
    try {
      await redis(config, commandsFor(parsed.data, new Date()));
    } catch (error) {
      console.error("[stats] could not record an event:", error instanceof Error ? error.message : error);
    }
  }
  return new Response(null, { status: 204, headers: noStore });
}

function authorized(request: Request, readToken: string): boolean {
  const url = new URL(request.url);
  const header = request.headers.get("authorization");
  const given = header?.startsWith("Bearer ") ? header.slice(7) : (url.searchParams.get("token") ?? "");
  const a = Buffer.from(given);
  const b = Buffer.from(readToken);
  return a.length === b.length && timingSafeEqual(a, b);
}

export async function GET(request: Request) {
  const config = readConfig(process.env);
  if (!config?.readToken) return Response.json({ error: "Counter not configured" }, { status: 404, headers: noStore });
  if (!authorized(request, config.readToken)) return Response.json({ error: "Unauthorized" }, { status: 401, headers: noStore });

  const requested = new URL(request.url).searchParams.get("month");
  const month = requested && /^\d{4}-(0[1-9]|1[0-2])$/.test(requested) ? requested : monthOf(new Date());
  try {
    const months = previousMonths(month, HISTORY_MONTHS);
    const [monthly, total, redMonthly, redTotal, ...past] = await redis(config, [
      ["HGETALL", monthKey("subnetting", month)],
      ["HGETALL", totalKey("subnetting")],
      ["HGETALL", monthKey("red", month)],
      ["HGETALL", totalKey("red")],
      ...months.map((m) => ["HGETALL", monthKey("subnetting", m)]),
    ]);
    return Response.json(
      {
        tool: "subnetting",
        month,
        monthCounts: summarize(parseHash(monthly)),
        allTime: summarize(parseHash(total)),
        history: months.map((m, i) => historyEntry(m, parseHash(past[i]))),
        red: { monthCounts: summarizeRed(parseHash(redMonthly)), allTime: summarizeRed(parseHash(redTotal)) },
      },
      { headers: noStore },
    );
  } catch (error) {
    console.error("[stats] could not read the counts:", error instanceof Error ? error.message : error);
    return Response.json({ error: "Could not read the counts" }, { status: 502, headers: noStore });
  }
}
