/**
 * IPv6 calculator maths, with BigInt (no BigInt literals: the build targets
 * ES2017). Addresses are 128-bit unsigned integers. Text output follows
 * RFC 5952: lowercase, no leading zeros, the longest run of two or more zero
 * groups shortened to "::" (the first one on a tie) and IPv4-mapped addresses
 * with the IPv4 part in dotted decimal.
 */

const ZERO = BigInt(0);
const ONE = BigInt(1);
const BITS = BigInt(128);
const ALL = (ONE << BITS) - ONE;
const HEXTET = BigInt(0xffff);
const SIXTEEN = BigInt(16);

export type Ipv6Input = { address: bigint; prefix: number; zone: string | null };
export type Ipv6InputError = { error: "empty" | "address" | "prefix" };

const IPV4_OCTET = /^(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)$/;

function parseEmbeddedIpv4(text: string): number[] | null {
  const parts = text.split(".");
  if (parts.length !== 4 || !parts.every((part) => IPV4_OCTET.test(part))) return null;
  return parts.map(Number);
}

/** 8 hextets of a textual IPv6 address, or null. Accepts "::" once and a trailing dotted IPv4. */
function parseHextets(text: string): number[] | null {
  if (text.length === 0 || /[^0-9a-f:.]/i.test(text)) return null;
  const halves = text.split("::");
  if (halves.length > 2) return null;
  const toGroups = (part: string, allowIpv4: boolean): number[] | null => {
    if (part === "") return [];
    const pieces = part.split(":");
    const groups: number[] = [];
    for (let i = 0; i < pieces.length; i++) {
      const piece = pieces[i];
      if (allowIpv4 && i === pieces.length - 1 && piece.includes(".")) {
        const octets = parseEmbeddedIpv4(piece);
        if (!octets) return null;
        groups.push((octets[0] << 8) | octets[1], (octets[2] << 8) | octets[3]);
      } else if (/^[0-9a-f]{1,4}$/i.test(piece)) {
        groups.push(parseInt(piece, 16));
      } else {
        return null;
      }
    }
    return groups;
  };
  if (halves.length === 1) {
    const groups = toGroups(halves[0], true);
    return groups && groups.length === 8 ? groups : null;
  }
  const head = toGroups(halves[0], false);
  const tail = toGroups(halves[1], true);
  // "::" stands for at least one zero group.
  if (!head || !tail || head.length + tail.length > 7) return null;
  return [...head, ...Array<number>(8 - head.length - tail.length).fill(0), ...tail];
}

export function parseIpv6Address(text: string): bigint | null {
  const groups = parseHextets(text.trim());
  if (!groups) return null;
  return groups.reduce((value, group) => (value << SIXTEEN) | BigInt(group), ZERO);
}

/**
 * "2001:db8::1/64", "[fe80::1%eth0]/64", "2001:db8::1" (read as /128).
 * The zone (%eth0) only matters on the local machine: it is kept apart.
 */
export function parseIpv6Input(raw: string): Ipv6Input | Ipv6InputError {
  let text = raw.trim();
  if (text === "") return { error: "empty" };
  let prefix = 128;
  const slash = text.indexOf("/");
  if (slash !== -1) {
    const prefixText = text.slice(slash + 1).trim();
    if (!/^\d{1,3}$/.test(prefixText) || Number(prefixText) > 128) return { error: "prefix" };
    prefix = Number(prefixText);
    text = text.slice(0, slash).trim();
  }
  if (text.startsWith("[") && text.endsWith("]")) text = text.slice(1, -1);
  let zone: string | null = null;
  const percent = text.indexOf("%");
  if (percent !== -1) {
    zone = text.slice(percent + 1);
    text = text.slice(0, percent);
    if (!/^[\w.-]{1,32}$/.test(zone)) return { error: "address" };
  }
  const address = parseIpv6Address(text);
  if (address === null) return { error: "address" };
  return { address, prefix, zone };
}

export function hextets(address: bigint): number[] {
  return Array.from({ length: 8 }, (_, i) => Number((address >> BigInt(112 - 16 * i)) & HEXTET));
}

/** Full form: eight groups of four hex digits. */
export function expandIpv6(address: bigint): string {
  return hextets(address)
    .map((group) => group.toString(16).padStart(4, "0"))
    .join(":");
}

const MAPPED_PREFIX = BigInt(0xffff) << BigInt(32);
const MAPPED_MASK = ALL ^ ((ONE << BigInt(32)) - ONE);

export function isIpv4Mapped(address: bigint): boolean {
  return (address & MAPPED_MASK) === MAPPED_PREFIX;
}

/** Short form, RFC 5952. */
export function compressIpv6(address: bigint): string {
  if (isIpv4Mapped(address)) {
    const v4 = Number(address & ((ONE << BigInt(32)) - ONE));
    return `::ffff:${[v4 >>> 24, (v4 >>> 16) & 255, (v4 >>> 8) & 255, v4 & 255].join(".")}`;
  }
  const groups = hextets(address);
  let bestStart = -1;
  let bestLength = 0;
  for (let i = 0; i < 8; ) {
    if (groups[i] !== 0) {
      i++;
      continue;
    }
    let j = i;
    while (j < 8 && groups[j] === 0) j++;
    if (j - i > bestLength) {
      bestStart = i;
      bestLength = j - i;
    }
    i = j;
  }
  const hex = groups.map((group) => group.toString(16));
  if (bestLength < 2) return hex.join(":");
  return `${hex.slice(0, bestStart).join(":")}::${hex.slice(bestStart + bestLength).join(":")}`;
}

export function maskOf(prefix: number): bigint {
  return prefix === 0 ? ZERO : ALL ^ ((ONE << BigInt(128 - prefix)) - ONE);
}

export function networkOf(address: bigint, prefix: number): bigint {
  return address & maskOf(prefix);
}

export function lastOf(address: bigint, prefix: number): bigint {
  return networkOf(address, prefix) | (ALL ^ maskOf(prefix));
}

/** 2^(128 − prefix), exactly. */
export function addressCount(prefix: number): bigint {
  return ONE << BigInt(128 - prefix);
}

/* ---------- Address types ---------- */

export type Ipv6Kind =
  | "unspecified"
  | "loopback"
  | "mapped"
  | "nat64"
  | "nat64Local"
  | "discard"
  | "teredo"
  | "documentation"
  | "sixToFour"
  | "linkLocal"
  | "siteLocal"
  | "uniqueLocal"
  | "multicast"
  | "global"
  | "reserved";

/** Most specific first. RFC 4291, 6052, 8215, 6666, 4380, 3849, 9637, 3056, 3879, 4193. */
export const ipv6Ranges: ReadonlyArray<{ kind: Ipv6Kind; network: string; prefix: number }> = [
  { kind: "unspecified", network: "::", prefix: 128 },
  { kind: "loopback", network: "::1", prefix: 128 },
  { kind: "mapped", network: "::ffff:0:0", prefix: 96 },
  { kind: "nat64", network: "64:ff9b::", prefix: 96 },
  { kind: "nat64Local", network: "64:ff9b:1::", prefix: 48 },
  { kind: "discard", network: "100::", prefix: 64 },
  { kind: "teredo", network: "2001::", prefix: 32 },
  { kind: "documentation", network: "2001:db8::", prefix: 32 },
  { kind: "documentation", network: "3fff::", prefix: 20 },
  { kind: "sixToFour", network: "2002::", prefix: 16 },
  { kind: "linkLocal", network: "fe80::", prefix: 10 },
  { kind: "siteLocal", network: "fec0::", prefix: 10 },
  { kind: "uniqueLocal", network: "fc00::", prefix: 7 },
  { kind: "multicast", network: "ff00::", prefix: 8 },
  { kind: "global", network: "2000::", prefix: 3 },
];

export function ipv6Kind(address: bigint): { kind: Ipv6Kind; range: string | null } {
  for (const range of ipv6Ranges) {
    if (networkOf(address, range.prefix) === parseIpv6Address(range.network)) {
      return { kind: range.kind, range: `${range.network}/${range.prefix}` };
    }
  }
  return { kind: "reserved", range: null };
}

/** Scope nibble of a multicast address (ff0X::): 1 interface, 2 link, 5 site, 8 organization, e global. */
export function multicastScope(address: bigint): number | null {
  if (ipv6Kind(address).kind !== "multicast") return null;
  return hextets(address)[0] & 0xf;
}

/* ---------- Interface ID, EUI-64 and reverse DNS ---------- */

const LOW64 = (ONE << BigInt(64)) - ONE;

/** The last 64 bits, as four groups. */
export function interfaceId(address: bigint): string {
  return hextets(address & LOW64)
    .slice(4)
    .map((group) => group.toString(16).padStart(4, "0"))
    .join(":");
}

/**
 * The MAC an EUI-64 interface ID was built from (ff:fe in the middle and the
 * U/L bit inverted, RFC 4291 appendix A), or null if it is not one.
 */
export function eui64Mac(address: bigint): string | null {
  const id = address & LOW64;
  if (((id >> BigInt(24)) & HEXTET) !== BigInt(0xfffe)) return null;
  const bytes = Array.from({ length: 8 }, (_, i) => Number((id >> BigInt(56 - 8 * i)) & BigInt(255)));
  const mac = [bytes[0] ^ 0x02, bytes[1], bytes[2], bytes[5], bytes[6], bytes[7]];
  return mac.map((byte) => byte.toString(16).padStart(2, "0")).join(":");
}

/** PTR name: the 32 nibbles reversed under ip6.arpa. */
export function reversePointer(address: bigint): string {
  return `${expandIpv6(address).replace(/:/g, "").split("").reverse().join(".")}.ip6.arpa`;
}

/* ---------- Splitting ---------- */

/** How many subnets are listed at most: IPv6 splits can be astronomically large. */
export const IPV6_SPLIT_SHOWN = 16;

export function splitIpv6(address: bigint, prefix: number, newPrefix: number): { count: bigint; first: bigint[] } {
  const network = networkOf(address, prefix);
  const count = ONE << BigInt(newPrefix - prefix);
  const step = addressCount(newPrefix);
  const shown = count < BigInt(IPV6_SPLIT_SHOWN) ? Number(count) : IPV6_SPLIT_SHOWN;
  return { count, first: Array.from({ length: shown }, (_, i) => network + step * BigInt(i)) };
}

/** 18446744073709551616 → "18.446.744.073.709.551.616". */
export function groupDigits(value: bigint, separator = "."): string {
  return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, separator);
}
