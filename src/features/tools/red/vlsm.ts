import { blockSize, networkOf, prefixForHosts } from "@/lib/math/ipv4";

/**
 * VLSM planner: carve one subnet per request out of a network, the largest
 * first, each block right after the previous one. Blocks are powers of two in
 * decreasing order, so every block starts aligned to its own size. Requests
 * of the same size keep the order they were written in.
 */

export const VLSM_MAX_REQUESTS = 64;
const MAX_HOSTS = 2 ** 31;

export type VlsmRequest = { name: string; hosts: number };
export type VlsmParseError = { error: "empty" | "line"; line?: number; text?: string } | { error: "tooMany" };

/**
 * One request per line or per comma: "Ventas 50", "Ventas: 50", "50".
 * Without a name, requests are called A, B, C…
 */
export function parseRequests(text: string): VlsmRequest[] | VlsmParseError {
  const items = text
    .split(/[\n,;]+/)
    .map((item) => item.trim())
    .filter((item) => item !== "");
  if (items.length === 0) return { error: "empty" };
  if (items.length > VLSM_MAX_REQUESTS) return { error: "tooMany" };
  const requests: VlsmRequest[] = [];
  for (const [index, item] of items.entries()) {
    const match = /^(?:(.*?)[\s:=]+)?(\d{1,10})(?:\s*hosts?)?$/i.exec(item);
    const hosts = match ? Number(match[2]) : NaN;
    if (!match || hosts < 1 || hosts > MAX_HOSTS) return { error: "line", line: index + 1, text: item };
    const name = (match[1] ?? "").trim().slice(0, 40) || letter(index);
    requests.push({ name, hosts });
  }
  return requests;
}

/** A, B, …, Z, AA, AB… */
export function letter(index: number): string {
  let name = "";
  for (let n = index + 1; n > 0; n = Math.floor((n - 1) / 26)) name = String.fromCharCode(65 + ((n - 1) % 26)) + name;
  return name;
}

export type VlsmRow = { index: number; name: string; hosts: number; prefix: number; network: number; broadcast: number; usable: number };

export type VlsmPlan =
  | { ok: true; network: number; prefix: number; rows: VlsmRow[]; used: number; total: number; free: Array<{ network: number; prefix: number }> }
  | { ok: false; network: number; prefix: number; needed: number; total: number; suggestedPrefix: number | null };

export function planVlsm(address: number, prefix: number, requests: readonly VlsmRequest[]): VlsmPlan {
  const network = networkOf(address, prefix);
  const total = blockSize(prefix);
  const sized = requests.map((request, index) => ({ ...request, index, prefix: prefixForHosts(request.hosts) }));
  const needed = sized.reduce((sum, request) => sum + blockSize(request.prefix), 0);
  if (needed > total) {
    // A sum of powers of two fits, largest first, in any block at least as big as the sum.
    const bits = Math.ceil(Math.log2(needed));
    return { ok: false, network, prefix, needed, total, suggestedPrefix: bits <= 32 ? 32 - bits : null };
  }
  const order = [...sized].sort((a, b) => a.prefix - b.prefix || a.index - b.index);
  let next = network;
  const rows = order.map((request) => {
    const size = blockSize(request.prefix);
    const row: VlsmRow = {
      index: request.index,
      name: request.name,
      hosts: request.hosts,
      prefix: request.prefix,
      network: next,
      broadcast: next + size - 1,
      usable: size - 2,
    };
    next += size;
    return row;
  });
  return { ok: true, network, prefix, rows, used: needed, total, free: rangeToBlocks(next, network + total - 1) };
}

/** The fewest aligned CIDR blocks that exactly cover [first, last]. */
export function rangeToBlocks(first: number, last: number): Array<{ network: number; prefix: number }> {
  const blocks: Array<{ network: number; prefix: number }> = [];
  let start = first;
  while (start <= last) {
    let size = 1;
    // Grow while the block stays aligned and inside the range.
    while (size < 2 ** 32 && start % (size * 2) === 0 && start + size * 2 - 1 <= last) size *= 2;
    blocks.push({ network: start, prefix: 32 - Math.log2(size) });
    start += size;
  }
  return blocks;
}
