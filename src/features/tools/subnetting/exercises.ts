import {
  bitsForSubnets,
  blockSize,
  broadcastOf,
  formatIp,
  fromOctets,
  maskFromPrefix,
  networkOf,
  octets,
  parseIp,
  parsePrefix,
  prefixForHosts,
  usableHosts,
} from "@/lib/math/ipv4";

/**
 * Exercises of the subnetting trainer: generation (seeded, so the first
 * exercise is the same on the server and in the browser), checking and the
 * step-by-step explanation. Pure: no React, no strings for the reader (the
 * explanation is a list of dictionary keys with their values).
 */

export const exerciseKinds = ["subred", "mascara", "dimensionar", "misma-red"] as const;
export type ExerciseKind = (typeof exerciseKinds)[number];

export const levels = ["facil", "medio", "dificil"] as const;
export type Level = (typeof levels)[number];

export type SubnetExercise = { kind: "subred"; ip: number; prefix: number };
export type MaskExercise = { kind: "mascara"; prefix: number; ask: "mask" | "prefix" };
export type SizingExercise =
  | { kind: "dimensionar"; need: "hosts"; count: number }
  | { kind: "dimensionar"; need: "subnets"; count: number; base: number; network: number };
export type SameNetworkExercise = { kind: "misma-red"; a: number; b: number; prefix: number };
export type Exercise = SubnetExercise | MaskExercise | SizingExercise | SameNetworkExercise;

/** Answer fields of each kind, in display order. */
export const fieldsByKind = {
  subred: ["network", "broadcast", "firstHost", "lastHost", "hosts"],
  mascara: ["answer"],
  dimensionar: ["prefix"],
  "misma-red": ["same"],
} as const satisfies Record<ExerciseKind, readonly string[]>;

export type FieldId = (typeof fieldsByKind)[ExerciseKind][number];
export type Answers = Partial<Record<FieldId, string>>;

/* ---------- Random numbers ---------- */

export type Random = () => number;

/** mulberry32: small, fast and deterministic for a given seed. */
export function seededRandom(seed: number): Random {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function int(random: Random, min: number, max: number): number {
  return min + Math.floor(random() * (max - min + 1));
}

function pick<T>(random: Random, items: readonly T[]): T {
  return items[Math.floor(random() * items.length)];
}

/* ---------- Generation ---------- */

const prefixRange: Record<Level, [number, number]> = {
  facil: [24, 30],
  medio: [16, 30],
  dificil: [8, 30],
};

/** Addresses look like the ones students meet: private ranges first, any unicast address when hard. */
function randomIp(random: Random, level: Level): number {
  if (level === "facil") return fromOctets(192, 168, int(random, 0, 255), int(random, 1, 254));
  if (level === "medio") {
    return random() < 0.5
      ? fromOctets(172, int(random, 16, 31), int(random, 0, 255), int(random, 1, 254))
      : fromOctets(10, int(random, 0, 255), int(random, 0, 255), int(random, 1, 254));
  }
  // Any unicast first octet (1–223) except 127, the loopback range.
  const first = int(random, 1, 222);
  return fromOctets(first >= 127 ? first + 1 : first, int(random, 0, 255), int(random, 0, 255), int(random, 0, 255));
}

/** A host address (not network, not broadcast) of the given subnet. */
function randomHost(random: Random, network: number, prefix: number): number {
  return (network + int(random, 1, blockSize(prefix) - 2)) >>> 0;
}

export function generateExercise(kind: ExerciseKind, level: Level, random: Random): Exercise {
  const [minPrefix, maxPrefix] = prefixRange[level];
  switch (kind) {
    case "subred": {
      const prefix = int(random, minPrefix, maxPrefix);
      const network = networkOf(randomIp(random, level), prefix);
      return { kind, prefix, ip: randomHost(random, network, prefix) };
    }
    case "mascara":
      return { kind, prefix: int(random, minPrefix, maxPrefix), ask: random() < 0.5 ? "mask" : "prefix" };
    case "dimensionar": {
      if (random() < 0.5) {
        // Smallest subnet for `count` hosts: the answer stays within the level's prefixes.
        const prefix = int(random, minPrefix, maxPrefix);
        // At least 2 hosts, so no prompt ever says "1 hosts".
        const count = int(random, Math.max(2, usableHosts(prefix + 1) + 1), usableHosts(prefix));
        return { kind, need: "hosts", count };
      }
      const base = level === "facil" ? 24 : level === "medio" ? pick(random, [16, 20, 24]) : pick(random, [8, 12, 16, 20]);
      const borrowed = int(random, 1, Math.min(30 - base, level === "facil" ? 6 : 10));
      const count = int(random, 2 ** (borrowed - 1) + 1, 2 ** borrowed);
      return { kind, need: "subnets", count, base, network: networkOf(randomIp(random, level), base) };
    }
    case "misma-red": {
      const prefix = int(random, minPrefix, maxPrefix);
      const network = networkOf(randomIp(random, level), prefix);
      const a = randomHost(random, network, prefix);
      if (random() < 0.5) {
        let b = randomHost(random, network, prefix);
        if (b === a && usableHosts(prefix) > 1) b = a === network + 1 ? a + 1 : a - 1;
        return { kind, prefix, a, b: b >>> 0 };
      }
      // A neighbour block, so both addresses still look alike.
      const size = blockSize(prefix);
      const neighbour = network + size <= 0xffffffff - size + 1 ? network + size : network - size;
      return { kind, prefix, a, b: randomHost(random, neighbour >>> 0, prefix) };
    }
  }
}

/* ---------- Solution ---------- */

export type Solution = Record<string, string>;

/** Expected value of every field, already formatted for display. */
export function solve(exercise: Exercise): Solution {
  switch (exercise.kind) {
    case "subred": {
      const { ip, prefix } = exercise;
      const network = networkOf(ip, prefix);
      const broadcast = broadcastOf(ip, prefix);
      return {
        network: formatIp(network),
        broadcast: formatIp(broadcast),
        firstHost: formatIp(network + 1),
        lastHost: formatIp(broadcast - 1),
        hosts: String(usableHosts(prefix)),
      };
    }
    case "mascara":
      return { answer: exercise.ask === "mask" ? formatIp(maskFromPrefix(exercise.prefix)) : `/${exercise.prefix}` };
    case "dimensionar":
      return { prefix: `/${sizingPrefix(exercise)}` };
    case "misma-red":
      return { same: String(sameNetwork(exercise)) };
  }
}

function sizingPrefix(exercise: SizingExercise): number {
  return exercise.need === "hosts" ? prefixForHosts(exercise.count) : exercise.base + bitsForSubnets(exercise.count);
}

function sameNetwork({ a, b, prefix }: SameNetworkExercise): boolean {
  return networkOf(a, prefix) === networkOf(b, prefix);
}

/* ---------- Checking ---------- */

export type FieldResult = "correct" | "wrong" | "invalid" | "empty";

/**
 * Checks each field. "invalid" means the text is not even a well-formed value
 * (for example "192.168.1" as an address), so the reader gets a format hint;
 * "empty" means the field was left blank.
 */
export function check(exercise: Exercise, answers: Answers): Partial<Record<FieldId, FieldResult>> {
  const result: Partial<Record<FieldId, FieldResult>> = {};
  const solution = solve(exercise);
  for (const field of fieldsByKind[exercise.kind]) {
    result[field] = checkField(exercise, field, answers[field] ?? "", solution[field]);
  }
  return result;
}

function checkField(exercise: Exercise, field: FieldId, raw: string, expected: string): FieldResult {
  const text = raw.trim();
  if (text === "") return "empty";
  const isAddress =
    exercise.kind === "subred" ? field !== "hosts" : exercise.kind === "mascara" && exercise.ask === "mask";
  if (isAddress) {
    const value = parseIp(normalizeAddress(text));
    if (value === null) return "invalid";
    return formatIp(value) === expected ? "correct" : "wrong";
  }
  if (field === "hosts") {
    // Thousands separators are fine: "65.534", "65,534" or "65 534".
    const digits = /^\d{1,3}([.,\s]\d{3})+$/.test(text) ? text.replace(/[.,\s]/g, "") : text;
    if (!/^\d+$/.test(digits)) return "invalid";
    return String(Number(digits)) === expected ? "correct" : "wrong";
  }
  if (field === "same") {
    if (text !== "true" && text !== "false") return "invalid";
    return text === expected ? "correct" : "wrong";
  }
  const prefix = parsePrefix(text);
  if (prefix === null) return "invalid";
  return `/${prefix}` === expected ? "correct" : "wrong";
}

/**
 * Forgiving reading of an address typed by a student: commas instead of dots
 * (Spanish number keyboards on phones often only offer the comma), spaces
 * around the separators and leading zeros ("192.168.001.010") are accepted.
 */
export function normalizeAddress(text: string): string {
  return text
    .replace(/\s*[.,]\s*/g, ".")
    .split(".")
    .map((part) => (/^\d{2,3}$/.test(part) ? part.replace(/^0+(?=\d)/, "") : part))
    .join(".");
}

/* ---------- Explanation ---------- */

/** One step of the explanation: a dictionary key and the values for its placeholders. */
export type Step = { key: string; values: Record<string, string | number> };

const ordinals = ["1", "2", "3", "4"] as const;

/**
 * The octet where the mask stops being 255: where the network ends. For /24
 * and other multiples of 8 it is the next octet, whose mask value is 0.
 */
function interestingOctet(prefix: number): number {
  return Math.min(3, Math.floor(prefix / 8));
}

export function explain(exercise: Exercise): Step[] {
  switch (exercise.kind) {
    case "subred": {
      const { ip, prefix } = exercise;
      const mask = maskFromPrefix(prefix);
      const index = interestingOctet(prefix);
      const maskOctet = octets(mask)[index];
      const step = 256 - maskOctet;
      const value = octets(ip)[index];
      const start = Math.floor(value / step) * step;
      const solution = solve(exercise);
      const hosts: Step = {
        key: "hosts",
        values: { bits: 32 - prefix, hosts: solution.hosts, first: solution.firstHost, last: solution.lastHost },
      };
      // /8, /16 and /24 end exactly at an octet: no block to work out.
      if (maskOctet === 0) {
        return [
          { key: "mask", values: { prefix, mask: formatIp(mask) } },
          { key: "boundary", values: { prefix, mask: formatIp(mask) } },
          { key: "hostOctets", values: { network: solution.network, broadcast: solution.broadcast } },
          hosts,
        ];
      }
      return [
        { key: "mask", values: { prefix, mask: formatIp(mask) } },
        { key: "block", values: { octet: ordinals[index], maskOctet, block: step } },
        { key: "range", values: { value, start, end: start + step - 1, block: step } },
        ...(index < 3 ? [{ key: "afterOctets", values: { count: 3 - index } }] : []),
        { key: "networkBroadcast", values: { network: solution.network, broadcast: solution.broadcast } },
        hosts,
      ];
    }
    case "mascara": {
      const { prefix } = exercise;
      const index = interestingOctet(prefix);
      const ones = prefix - index * 8;
      const weights = [128, 64, 32, 16, 8, 4, 2, 1].slice(0, ones);
      const steps: Step[] = [
        { key: "maskBits", values: { prefix, zeros: 32 - prefix } },
        { key: "maskFull", values: { full: index } },
      ];
      if (prefix < 32) {
        steps.push(
          ones === 0
            ? { key: "maskZero", values: {} }
            : ones === 1
              ? { key: "maskPartialOne", values: {} }
              : { key: "maskPartial", values: { ones, sum: weights.join(" + "), value: weights.reduce((a, b) => a + b, 0) } },
        );
      }
      steps.push({ key: "maskResult", values: { prefix, mask: formatIp(maskFromPrefix(prefix)) } });
      return steps;
    }
    case "dimensionar": {
      const prefix = sizingPrefix(exercise);
      if (exercise.need === "hosts") {
        const bits = 32 - prefix;
        return [
          { key: "needHosts", values: { count: exercise.count, total: exercise.count + 2 } },
          { key: "power", values: { bits, power: 2 ** bits, total: exercise.count + 2, fewer: bits - 1, fewerPower: 2 ** (bits - 1) } },
          { key: "hostPrefix", values: { bits, prefix, usable: usableHosts(prefix) } },
        ];
      }
      const bits = bitsForSubnets(exercise.count);
      return [
        { key: "needSubnets", values: { count: exercise.count, bits, power: 2 ** bits, fewer: bits - 1, fewerPower: 2 ** (bits - 1) } },
        { key: "subnetPrefix", values: { base: exercise.base, bits, prefix, usable: usableHosts(prefix) } },
      ];
    }
    case "misma-red": {
      const { a, b, prefix } = exercise;
      return [
        { key: "mask", values: { prefix, mask: formatIp(maskFromPrefix(prefix)) } },
        {
          key: "compare",
          values: { a: formatIp(a), b: formatIp(b), netA: formatIp(networkOf(a, prefix)), netB: formatIp(networkOf(b, prefix)) },
        },
        { key: sameNetwork(exercise) ? "same" : "different", values: {} },
      ];
    }
  }
}

/* ---------- Session statistics ---------- */

export type Stats = { streak: number; best: number; byKind: Record<ExerciseKind, { correct: number; total: number }> };

export function emptyStats(): Stats {
  return {
    streak: 0,
    best: 0,
    byKind: { subred: { correct: 0, total: 0 }, mascara: { correct: 0, total: 0 }, dimensionar: { correct: 0, total: 0 }, "misma-red": { correct: 0, total: 0 } },
  };
}

export function record(stats: Stats, kind: ExerciseKind, correct: boolean): Stats {
  const streak = correct ? stats.streak + 1 : 0;
  const current = stats.byKind[kind];
  return {
    streak,
    best: Math.max(stats.best, streak),
    byKind: { ...stats.byKind, [kind]: { correct: current.correct + (correct ? 1 : 0), total: current.total + 1 } },
  };
}

/** Kind with the lowest success rate among those tried at least three times. */
export function weakestKind(stats: Stats): ExerciseKind | null {
  let weakest: ExerciseKind | null = null;
  let lowest = 1;
  for (const kind of exerciseKinds) {
    const { correct, total } = stats.byKind[kind];
    if (total < 3) continue;
    const rate = correct / total;
    if (rate < lowest) {
      lowest = rate;
      weakest = kind;
    }
  }
  return weakest;
}
