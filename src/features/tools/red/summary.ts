import { blockSize, networkOf } from "@/lib/math/ipv4";
import { parseCalcInput } from "./calculator";
import { rangeToBlocks } from "./vlsm";

/**
 * Route summarisation (supernetting). The summary route is the longest prefix
 * shared by every address of every network, so it can include addresses that
 * were not in the list: those gaps are reported, together with the exact
 * minimal set of routes (what a router would keep without over-summarising).
 */

export const SUMMARY_MAX_NETWORKS = 256;

export type Block = { network: number; prefix: number };
export type SummaryParseError = { error: "empty" } | { error: "tooMany" } | { error: "line"; line: number; text: string };

/** One network per line, comma or semicolon: "10.1.4.0/24", "10.1.5.0 255.255.255.0" or an IP (a /32). */
export function parseNetworks(text: string): Array<Block & { hostBits: boolean }> | SummaryParseError {
  const items = text
    .split(/[\n,;]+/)
    .map((item) => item.trim())
    .filter((item) => item !== "");
  if (items.length === 0) return { error: "empty" };
  if (items.length > SUMMARY_MAX_NETWORKS) return { error: "tooMany" };
  const networks: Array<Block & { hostBits: boolean }> = [];
  for (const [index, item] of items.entries()) {
    const parsed = parseCalcInput(item);
    if ("error" in parsed) return { error: "line", line: index + 1, text: item };
    const network = networkOf(parsed.ip, parsed.prefix);
    networks.push({ network, prefix: parsed.prefix, hostBits: network !== parsed.ip });
  }
  return networks;
}

const end = (block: Block) => block.network + blockSize(block.prefix) - 1;

/** Number of leading bits two addresses share (32 if equal). */
export function commonBits(a: number, b: number): number {
  return Math.clz32((a ^ b) >>> 0);
}

export function summarize(networks: readonly Block[]) {
  const first = Math.min(...networks.map((block) => block.network));
  const last = Math.max(...networks.map(end));
  const prefix = commonBits(first, last);
  const summary: Block = { network: networkOf(first, prefix), prefix };

  // Union of the inputs as sorted, merged address ranges.
  const ranges: Array<[number, number]> = [];
  for (const block of [...networks].sort((a, b) => a.network - b.network)) {
    const range: [number, number] = [block.network, end(block)];
    const previous = ranges[ranges.length - 1];
    if (previous && range[0] <= previous[1] + 1) previous[1] = Math.max(previous[1], range[1]);
    else ranges.push(range);
  }
  const exact = ranges.flatMap(([from, to]) => rangeToBlocks(from, to));
  const covered = ranges.reduce((sum, [from, to]) => sum + (to - from + 1), 0);

  const gaps: Block[] = [];
  let cursor = summary.network;
  for (const [from, to] of ranges) {
    if (from > cursor) gaps.push(...rangeToBlocks(cursor, from - 1));
    cursor = to + 1;
  }
  if (cursor <= end(summary)) gaps.push(...rangeToBlocks(cursor, end(summary)));

  return { summary, exact, gaps, covered, size: blockSize(prefix), isExact: covered === blockSize(prefix), first, last };
}
