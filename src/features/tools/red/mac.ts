/**
 * MAC addresses for /tools/navaja-suiza: reading any usual notation, the
 * meaning of the two flag bits, the usual notations, and the prefixes to look
 * up in the IEEE registry.
 */

/**
 * Reads 6 bytes from "00:1A:2B:3C:4D:5E", "00-1a-2b-3c-4d-5e",
 * "001a.2b3c.4d5e" (Cisco), "001A2B3C4D5E" or "00 1a 2b 3c 4d 5e". Separators
 * must be consistent. Returns null if it is not a MAC.
 */
export function parseMac(text: string): number[] | null {
  const t = text.trim();
  let hex: string | null = null;
  if (/^[0-9a-f]{2}([:\- ])[0-9a-f]{2}(\1[0-9a-f]{2}){4}$/i.test(t)) hex = t.replace(/[:\- ]/g, "");
  else if (/^[0-9a-f]{4}\.[0-9a-f]{4}\.[0-9a-f]{4}$/i.test(t)) hex = t.replace(/\./g, "");
  else if (/^[0-9a-f]{12}$/i.test(t)) hex = t;
  if (hex === null) return null;
  return Array.from({ length: 6 }, (_, i) => parseInt(hex.slice(i * 2, i * 2 + 2), 16));
}

export type MacFacts = {
  bytes: number[];
  /** I/G bit (least significant bit of the first byte): 1 = group (multicast). */
  multicast: boolean;
  /** U/L bit (second least significant bit): 1 = locally administered (often a random, private MAC). */
  local: boolean;
  broadcast: boolean;
  formats: { colon: string; hyphen: string; cisco: string; bare: string };
  /** Upper-case hex digits to look up, longest first: MA-S (9), MA-M (7), MA-L (6). */
  lookupPrefixes: string[];
};

export function macFacts(bytes: number[]): MacFacts {
  const hex = bytes.map((b) => b.toString(16).padStart(2, "0")).join("");
  const upper = hex.toUpperCase();
  const pairs = upper.match(/../g)!;
  return {
    bytes,
    multicast: (bytes[0] & 1) === 1,
    local: (bytes[0] & 2) === 2,
    broadcast: bytes.every((b) => b === 0xff),
    formats: {
      colon: pairs.join(":"),
      hyphen: pairs.join("-"),
      cisco: hex.match(/..../g)!.join("."),
      bare: upper,
    },
    lookupPrefixes: [upper.slice(0, 9), upper.slice(0, 7), upper.slice(0, 6)],
  };
}

/** The vendor file to fetch (public/oui/XXX.json) and the keys to try in it, longest first. */
export function vendorLookup(facts: MacFacts): { file: string; keys: string[] } {
  return { file: facts.lookupPrefixes[2].slice(0, 3), keys: facts.lookupPrefixes.map((prefix) => prefix.slice(3)) };
}

/** The most specific registered vendor, given the contents of its file. */
export function findVendor(shard: Record<string, string>, keys: string[]): { vendor: string; prefixLength: number } | null {
  for (const key of keys) {
    if (Object.hasOwn(shard, key)) return { vendor: shard[key], prefixLength: key.length + 3 };
  }
  return null;
}
