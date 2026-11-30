/**
 * IPv4 arithmetic for the subnetting trainer. Addresses are unsigned 32-bit
 * integers (always normalised with `>>> 0`); prefixes go from 0 to 32.
 */

export const MAX_PREFIX = 32;

/** Strict dotted-quad parser: four decimal octets 0–255, no leading zeros, surrounding spaces ignored. */
export function parseIp(text: string): number | null {
  const parts = text.trim().split(".");
  if (parts.length !== 4) return null;
  let value = 0;
  for (const part of parts) {
    if (!/^(0|[1-9]\d{0,2})$/.test(part)) return null;
    const octet = Number(part);
    if (octet > 255) return null;
    value = value * 256 + octet;
  }
  return value >>> 0;
}

export function formatIp(value: number): string {
  return octets(value).join(".");
}

export function octets(value: number): [number, number, number, number] {
  const v = value >>> 0;
  return [(v >>> 24) & 255, (v >>> 16) & 255, (v >>> 8) & 255, v & 255];
}

export function fromOctets(a: number, b: number, c: number, d: number): number {
  return (((a & 255) << 24) | ((b & 255) << 16) | ((c & 255) << 8) | (d & 255)) >>> 0;
}

export function maskFromPrefix(prefix: number): number {
  if (prefix <= 0) return 0;
  if (prefix >= 32) return 0xffffffff;
  return (0xffffffff << (32 - prefix)) >>> 0;
}

/** Prefix of a valid (contiguous) mask, or null if the ones are not contiguous. */
export function prefixFromMask(mask: number): number | null {
  const m = mask >>> 0;
  for (let prefix = 0; prefix <= 32; prefix++) {
    if (maskFromPrefix(prefix) === m) return prefix;
  }
  return null;
}

/** Accepts "26" or "/26" (spaces ignored). */
export function parsePrefix(text: string): number | null {
  const match = /^\/?\s*(\d{1,2})$/.exec(text.trim());
  if (!match) return null;
  const prefix = Number(match[1]);
  return prefix <= 32 ? prefix : null;
}

export function networkOf(ip: number, prefix: number): number {
  return (ip & maskFromPrefix(prefix)) >>> 0;
}

export function broadcastOf(ip: number, prefix: number): number {
  return (networkOf(ip, prefix) | ~maskFromPrefix(prefix)) >>> 0;
}

/** Addresses in the block (2^host bits). */
export function blockSize(prefix: number): number {
  return 2 ** (32 - prefix);
}

/** Usable host addresses: the block minus network and broadcast (prefixes up to /30). */
export function usableHosts(prefix: number): number {
  return Math.max(0, blockSize(prefix) - 2);
}

/** Smallest subnet (largest prefix) with at least `hosts` usable addresses. */
export function prefixForHosts(hosts: number): number {
  const hostBits = Math.max(2, Math.ceil(Math.log2(hosts + 2)));
  return 32 - hostBits;
}

/** Bits to borrow from the host part to get at least `subnets` subnets. */
export function bitsForSubnets(subnets: number): number {
  return Math.max(0, Math.ceil(Math.log2(subnets)));
}

/** "11000000.10101000.00000001.00000000" */
export function toBinary(value: number): string {
  return octets(value)
    .map((octet) => octet.toString(2).padStart(8, "0"))
    .join(".");
}
