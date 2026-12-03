import { normalizeAddress } from "@/features/tools/subnetting/exercises";
import { formatIp, parseIp, toBinary } from "@/lib/math/ipv4";

/**
 * Conversions for /tools/navaja-suiza: whole numbers between bases (with
 * BigInt, so any size is exact) and IPv4 addresses between notations.
 */

export const bases = { dec: 10, bin: 2, hex: 16, oct: 8 } as const;
export type Base = keyof typeof bases;

const digitsOf: Record<Base, RegExp> = {
  dec: /^\d+$/,
  bin: /^[01]+$/,
  hex: /^[0-9a-f]+$/i,
  oct: /^[0-7]+$/,
};
const prefixOf: Record<Base, RegExp> = { dec: /^$/, bin: /^0b/i, hex: /^0x/i, oct: /^0o/i };

/** Largest number accepted: plenty for networking (2^128 covers IPv6). */
// BigInt() calls instead of 0n-style literals: the project targets ES2017.
const ZERO = BigInt(0);
export const MAX_VALUE = (BigInt(1) << BigInt(128)) - BigInt(1);

/**
 * Reads a non-negative whole number written in `base`. Accepts the usual
 * prefix (0b, 0x, 0o) and spaces, dots, underscores or colons as separators
 * ("1100 0000", "c0:a8", "1_000"). Returns null if it is not valid.
 */
export function parseNumber(text: string, base: Base): bigint | null {
  let t = text.trim().replace(prefixOf[base], "");
  t = base === "dec" ? t.replace(/[\s_.]/g, "") : t.replace(/[\s_.:]/g, "");
  if (!t || !digitsOf[base].test(t)) return null;
  const radix = BigInt(bases[base]);
  let value = ZERO;
  for (const char of t.toLowerCase()) value = value * radix + BigInt(parseInt(char, bases[base]));
  return value <= MAX_VALUE ? value : null;
}

export function formatNumber(value: bigint, base: Base): string {
  const raw = value.toString(bases[base]);
  if (base === "hex") return raw.toUpperCase();
  return raw;
}

/** Binary in groups of 4 (nibbles), padded to whole bytes: "1100 0000". */
export function groupedBinary(value: bigint): string {
  let raw = value.toString(2);
  raw = raw.padStart(Math.ceil(raw.length / 8) * 8, "0");
  return raw.match(/.{4}/g)!.join(" ");
}

/* ---------- IPv4 notations ---------- */

export type IpNotations = { dotted: string; integer: string; hex: string; binary: string; hexDotted: string };

export function ipNotations(ip: number): IpNotations {
  return {
    dotted: formatIp(ip),
    integer: String(ip >>> 0),
    hex: `0x${(ip >>> 0).toString(16).toUpperCase().padStart(8, "0")}`,
    hexDotted: formatIp(ip)
      .split(".")
      .map((octet) => Number(octet).toString(16).toUpperCase().padStart(2, "0"))
      .join("."),
    binary: toBinary(ip),
  };
}

/**
 * Reads an IPv4 address in any of those notations: dotted decimal
 * (192.168.1.1; commas and leading zeros allowed), a 32-bit integer (3232235777), hexadecimal
 * (0xC0A80101) or dotted binary (11000000.10101000.00000001.00000001).
 */
export function parseAnyIp(text: string): number | null {
  const t = text.trim();
  if (!t) return null;
  if (/^[01]{8}(\.[01]{8}){3}$/.test(t)) {
    return (t.split(".").reduce((total, octet) => total * 256 + parseInt(octet, 2), 0)) >>> 0;
  }
  if (/^0x[0-9a-f]{1,8}$/i.test(t)) return parseInt(t.slice(2), 16) >>> 0;
  if (/^\d+$/.test(t)) {
    const n = Number(t);
    return Number.isSafeInteger(n) && n <= 0xffffffff ? n >>> 0 : null;
  }
  return parseIp(normalizeAddress(t));
}
