import { normalizeAddress } from "@/features/tools/subnetting/exercises";
import { blockSize, broadcastOf, formatIp, maskFromPrefix, networkOf, parseIp, prefixFromMask } from "@/lib/math/ipv4";

/**
 * IPv4 subnet calculator for /tools/navaja-suiza. Pure: parsing what a person
 * types, the subnet facts, the kind of address and splitting into subnets.
 */

export type CalcInput = { ip: number; prefix: number };
export type CalcError = "empty" | "address" | "prefix" | "mask";

/**
 * Reads "192.168.1.10/24", "192.168.1.10 /24", "192.168.1.10 255.255.255.0"
 * or "192.168.1.10/255.255.255.0". Forgiving like the trainer: commas for
 * dots (Spanish phone keyboards) and leading zeros ("192.168.001.010"). A bare
 * address means /32; a trailing "/" with nothing after it is a missing prefix.
 */
export function parseCalcInput(text: string): CalcInput | { error: CalcError } {
  const cleaned = text.trim().replace(/,/g, ".");
  if (!cleaned) return { error: "empty" };
  if (/\/\s*$/.test(cleaned)) {
    return parseIp(normalizeAddress(cleaned.replace(/\/\s*$/, ""))) === null ? { error: "address" } : { error: "prefix" };
  }
  const match = /^(\S+?)\s*(?:(?:\/|\s)\s*(\S+))?$/.exec(cleaned);
  if (!match) return { error: "address" };
  const ip = parseIp(normalizeAddress(match[1]));
  if (ip === null) return { error: "address" };
  const suffix = match[2];
  if (suffix === undefined) return { ip, prefix: 32 };
  if (/^\/?\d{1,2}$/.test(suffix)) {
    const prefix = Number(suffix.replace("/", ""));
    return prefix <= 32 ? { ip, prefix } : { error: "prefix" };
  }
  const mask = parseIp(normalizeAddress(suffix.replace(/^\//, "")));
  if (mask === null) return { error: "mask" };
  const prefix = prefixFromMask(mask);
  return prefix === null ? { error: "mask" } : { ip, prefix };
}

/* ---------- Kind of address ---------- */

/** Special-purpose ranges (RFC 6890 and friends), most specific first. */
export const addressRanges = [
  { kind: "limitedBroadcast", cidr: "255.255.255.255/32", rfc: "RFC 919" },
  { kind: "thisNetwork", cidr: "0.0.0.0/8", rfc: "RFC 1122" },
  { kind: "private", cidr: "10.0.0.0/8", rfc: "RFC 1918" },
  { kind: "cgnat", cidr: "100.64.0.0/10", rfc: "RFC 6598" },
  { kind: "loopback", cidr: "127.0.0.0/8", rfc: "RFC 1122" },
  { kind: "linkLocal", cidr: "169.254.0.0/16", rfc: "RFC 3927" },
  { kind: "private", cidr: "172.16.0.0/12", rfc: "RFC 1918" },
  { kind: "ietf", cidr: "192.0.0.0/24", rfc: "RFC 6890" },
  { kind: "documentation", cidr: "192.0.2.0/24", rfc: "RFC 5737" },
  { kind: "private", cidr: "192.168.0.0/16", rfc: "RFC 1918" },
  { kind: "benchmarking", cidr: "198.18.0.0/15", rfc: "RFC 2544" },
  { kind: "documentation", cidr: "198.51.100.0/24", rfc: "RFC 5737" },
  { kind: "documentation", cidr: "203.0.113.0/24", rfc: "RFC 5737" },
  { kind: "multicast", cidr: "224.0.0.0/4", rfc: "RFC 5771" },
  { kind: "reserved", cidr: "240.0.0.0/4", rfc: "RFC 1112" },
] as const;

export type AddressKind = (typeof addressRanges)[number]["kind"] | "public";

export function addressKind(ip: number): { kind: AddressKind; cidr?: string; rfc?: string } {
  for (const range of addressRanges) {
    const [base, bits] = range.cidr.split("/");
    if (networkOf(ip, Number(bits)) === parseIp(base)) return { kind: range.kind, cidr: range.cidr, rfc: range.rfc };
  }
  return { kind: "public" };
}

/** Historical class by the first octet (classful addressing, replaced by CIDR in 1993). */
export function ipClass(ip: number): "A" | "B" | "C" | "D" | "E" {
  const first = ip >>> 24;
  if (first < 128) return "A";
  if (first < 192) return "B";
  if (first < 224) return "C";
  if (first < 240) return "D";
  return "E";
}

/* ---------- Subnet facts ---------- */

export type SubnetFacts = {
  ip: number;
  prefix: number;
  mask: number;
  wildcard: number;
  network: number;
  broadcast: number;
  /** null for /32 (a single address, no range). */
  firstHost: number;
  lastHost: number;
  /** Total addresses in the block. */
  addresses: number;
  /** Usable host addresses: block − 2, except /31 (2, RFC 3021) and /32 (1). */
  hosts: number;
  /** "network", "broadcast" or "host": what the typed address is inside its subnet. */
  role: "network" | "broadcast" | "host" | "single" | "pointToPoint";
};

export function subnetFacts({ ip, prefix }: CalcInput): SubnetFacts {
  const mask = maskFromPrefix(prefix);
  const network = networkOf(ip, prefix);
  const broadcast = broadcastOf(ip, prefix);
  const addresses = blockSize(prefix);
  const base = { ip, prefix, mask, wildcard: ~mask >>> 0, network, broadcast, addresses };
  if (prefix === 32) return { ...base, firstHost: network, lastHost: network, hosts: 1, role: "single" };
  if (prefix === 31) return { ...base, firstHost: network, lastHost: broadcast, hosts: 2, role: "pointToPoint" };
  return {
    ...base,
    firstHost: (network + 1) >>> 0,
    lastHost: (broadcast - 1) >>> 0,
    hosts: addresses - 2,
    role: ip === network ? "network" : ip === broadcast ? "broadcast" : "host",
  };
}

/* ---------- Splitting ---------- */

export const SPLIT_LIMIT = 256;

/** The subnets of `network/prefix` at `newPrefix`, up to SPLIT_LIMIT (the count is always exact). */
export function splitSubnets(network: number, prefix: number, newPrefix: number) {
  if (newPrefix <= prefix || newPrefix > 32) return { count: 0, subnets: [] as Array<{ network: number; broadcast: number }> };
  const count = 2 ** (newPrefix - prefix);
  const size = blockSize(newPrefix);
  const shown = Math.min(count, SPLIT_LIMIT);
  const subnets = Array.from({ length: shown }, (_, i) => {
    const start = (networkOf(network, prefix) + i * size) >>> 0;
    return { network: start, broadcast: (start + size - 1) >>> 0 };
  });
  return { count, subnets };
}

export { formatIp };
