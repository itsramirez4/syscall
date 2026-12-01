import { describe, expect, it } from "vitest";
import {
  check,
  exerciseKinds,
  explain,
  fieldsOf,
  generateExercise,
  levels,
  seededRandom,
  solve,
  type Exercise,
  type Level,
} from "@/features/tools/subnetting/exercises";
import { formatIp, parseIp } from "@/lib/math/ipv4";

/**
 * Students learn from this tool, so a wrong solution or an accepted wrong
 * answer teaches them something false. These tests check the trainer against
 * arithmetic written here, independently of src/ (plain numbers and loops, no
 * bit operations), on thousands of generated exercises.
 */

/* ---------- Independent arithmetic ---------- */

const ipv4 = (n: number) => [24, 16, 8, 0].map((shift) => Math.floor(n / 2 ** shift) % 256).join(".");
const octet = (n: number, index: number) => Math.floor(n / 2 ** (24 - 8 * index)) % 256;
const networkOf = (ip: number, prefix: number) => Math.floor(ip / 2 ** (32 - prefix)) * 2 ** (32 - prefix);
const maskOf = (prefix: number) => ipv4(2 ** 32 - 2 ** (32 - prefix));
const smallestPrefixFor = (hosts: number) => {
  let bits = 2;
  while (2 ** bits - 2 < hosts) bits++;
  return 32 - bits;
};
const borrowedBitsFor = (subnets: number) => {
  let bits = 0;
  while (2 ** bits < subnets) bits++;
  return bits;
};

function expectedSolution(e: Exercise): Record<string, string> {
  switch (e.kind) {
    case "subred": {
      const network = networkOf(e.ip, e.prefix);
      const broadcast = network + 2 ** (32 - e.prefix) - 1;
      return {
        network: ipv4(network),
        broadcast: ipv4(broadcast),
        firstHost: ipv4(network + 1),
        lastHost: ipv4(broadcast - 1),
        hosts: String(2 ** (32 - e.prefix) - 2),
      };
    }
    case "mascara":
      return { answer: e.ask === "mask" ? maskOf(e.prefix) : `/${e.prefix}` };
    case "dimensionar":
      return { prefix: `/${e.need === "hosts" ? smallestPrefixFor(e.count) : e.base + borrowedBitsFor(e.count)}` };
    case "misma-red":
      return { same: String(networkOf(e.a, e.prefix) === networkOf(e.b, e.prefix)) };
    case "wildcard":
      return { answer: e.ask === "wildcard" ? ipv4(2 ** (32 - e.prefix) - 1) : `/${e.prefix}` };
    case "vlsm": {
      // Largest request first; each block right after the previous one.
      const order = e.hosts.map((hosts, row) => ({ hosts, row })).sort((x, y) => y.hosts - x.hosts);
      const solution: Record<string, string> = {};
      let next = e.network;
      for (const { hosts, row } of order) {
        let size = 4;
        while (size - 2 < hosts) size *= 2;
        solution[`${row}.network`] = ipv4(next);
        solution[`${row}.prefix`] = `/${32 - Math.log2(size)}`;
        solution[`${row}.firstHost`] = ipv4(next + 1);
        solution[`${row}.lastHost`] = ipv4(next + size - 2);
        next += size;
      }
      return solution;
    }
  }
}

const levelPrefixes: Record<Level, [number, number]> = { facil: [24, 30], medio: [16, 30], dificil: [8, 30] };

function generated(perCombination: number, seed: number): Array<{ level: Level; exercise: Exercise }> {
  const random = seededRandom(seed);
  const all: Array<{ level: Level; exercise: Exercise }> = [];
  for (const kind of exerciseKinds) {
    for (const level of levels) {
      for (let i = 0; i < perCombination; i++) all.push({ level, exercise: generateExercise(kind, level, random) });
    }
  }
  return all;
}

const sample = generated(800, 31337);

/* ---------- Solutions and generated exercises ---------- */

describe("subnetting trainer, checked against independent arithmetic", { timeout: 60_000 }, () => {
  it("every solution matches", () => {
    for (const { exercise } of sample) expect(solve(exercise)).toEqual(expectedSolution(exercise));
  });

  it("exercises stay inside their level and look like the addresses students meet", () => {
    for (const { level, exercise: e } of sample) {
      const [min, max] = levelPrefixes[level];
      const address =
        e.kind === "subred"
          ? e.ip
          : e.kind === "misma-red"
            ? e.a
            : e.kind === "wildcard" || e.kind === "vlsm" || (e.kind === "dimensionar" && e.need === "subnets")
              ? e.network
              : null;
      if ("prefix" in e) {
        expect(e.prefix).toBeGreaterThanOrEqual(min);
        expect(e.prefix).toBeLessThanOrEqual(max);
      }
      const prefixes = Object.entries(expectedSolution(e))
        .filter(([id]) => id === "prefix" || id.endsWith(".prefix"))
        .map(([, value]) => Number(value.slice(1)));
      for (const answer of prefixes) {
        expect(answer).toBeGreaterThanOrEqual(min);
        expect(answer).toBeLessThanOrEqual(max);
      }
      if (address === null) continue;
      const [first, second] = [octet(address, 0), octet(address, 1)];
      if (level === "facil") expect([first, second]).toEqual([192, 168]);
      if (level === "medio") expect(first === 10 || (first === 172 && second >= 16 && second <= 31)).toBe(true);
      expect(first).toBeGreaterThanOrEqual(1);
      expect(first).toBeLessThanOrEqual(223);
      expect(first).not.toBe(127);
    }
  });

  it("hosts and same-network questions use real host addresses; the other subnet is the neighbour", () => {
    for (const { exercise: e } of sample) {
      if (e.kind === "subred") {
        const network = networkOf(e.ip, e.prefix);
        expect(e.ip).toBeGreaterThan(network);
        expect(e.ip).toBeLessThan(network + 2 ** (32 - e.prefix) - 1);
      }
      if (e.kind === "misma-red") {
        expect(e.a).not.toBe(e.b);
        for (const address of [e.a, e.b]) {
          const network = networkOf(address, e.prefix);
          expect(address).toBeGreaterThan(network);
          expect(address).toBeLessThan(network + 2 ** (32 - e.prefix) - 1);
        }
        const gap = Math.abs(networkOf(e.a, e.prefix) - networkOf(e.b, e.prefix));
        expect([0, 2 ** (32 - e.prefix)]).toContain(gap);
      }
      if (e.kind === "dimensionar") {
        expect(e.count).toBeGreaterThanOrEqual(2);
        if (e.need === "subnets") expect(networkOf(e.network, e.base)).toBe(e.network);
      }
      if (e.kind === "wildcard") expect(networkOf(e.network, e.prefix)).toBe(e.network);
      if (e.kind === "vlsm") {
        expect(networkOf(e.network, e.base)).toBe(e.network);
        expect(e.hosts.length).toBeGreaterThanOrEqual(3);
        // Unique answer: every request needs a different block size…
        const sizes = e.hosts.map((hosts) => {
          let size = 4;
          while (size - 2 < hosts) size *= 2;
          return size;
        });
        expect(new Set(sizes).size).toBe(sizes.length);
        // …each request really needs that size (one size smaller would not fit)…
        e.hosts.forEach((hosts, i) => {
          expect(hosts).toBeGreaterThanOrEqual(2);
          if (sizes[i] > 4) expect(hosts).toBeGreaterThan(sizes[i] / 2 - 2);
        });
        // …and everything fits in the base network.
        expect(sizes.reduce((a, b) => a + b, 0)).toBeLessThanOrEqual(2 ** (32 - e.base));
        // Allocated blocks are aligned to their size and do not overlap.
        const solution = expectedSolution(e);
        const blocks = e.hosts.map((_, row) => ({
          start: parseIp(solution[`${row}.network`])!,
          size: 2 ** (32 - Number(solution[`${row}.prefix`].slice(1))),
        }));
        for (const block of blocks) expect(block.start % block.size).toBe(0);
        const sorted = [...blocks].sort((x, y) => x.start - y.start);
        sorted.slice(1).forEach((block, i) => expect(block.start).toBeGreaterThanOrEqual(sorted[i].start + sorted[i].size));
      }
    }
    const answers = sample.filter(({ exercise }) => exercise.kind === "misma-red").map(({ exercise }) => solve(exercise).same);
    const yes = answers.filter((answer) => answer === "true").length / answers.length;
    expect(yes).toBeGreaterThan(0.4);
    expect(yes).toBeLessThan(0.6);
  });

  it("every number in every explanation is right", () => {
    for (const { exercise: e } of sample) {
      const steps = Object.fromEntries(explain(e).map((step) => [step.key, step.values]));
      if (e.kind === "subred") {
        const index = Math.min(3, Math.floor(e.prefix / 8));
        const maskOctet = 256 - 2 ** (8 - (e.prefix - index * 8));
        if (e.prefix % 8 === 0) {
          expect(Object.keys(steps)).toEqual(["mask", "boundary", "hostOctets", "hosts"]);
        } else {
          expect(steps.block).toEqual({ octet: String(index + 1), maskOctet, block: 256 - maskOctet });
          const value = octet(e.ip, index);
          expect(steps.range.value).toBe(value);
          expect(steps.range.start).toBe(octet(networkOf(e.ip, e.prefix), index));
          expect(steps.range.end).toBe(Number(steps.range.start) + 256 - maskOctet - 1);
          expect("afterOctets" in steps).toBe(index < 3);
        }
        expect(steps.mask.mask).toBe(maskOf(e.prefix));
        expect(steps.hosts.bits).toBe(32 - e.prefix);
      }
      if (e.kind === "dimensionar" && e.need === "hosts") {
        expect(steps.needHosts.total).toBe(e.count + 2);
        expect(Number(steps.power.fewerPower)).toBeLessThan(e.count + 2);
        expect(Number(steps.power.power)).toBeGreaterThanOrEqual(e.count + 2);
        const prefix = smallestPrefixFor(e.count);
        expect(steps.hostPrefix).toEqual({ bits: 32 - prefix, prefix, usable: 2 ** (32 - prefix) - 2 });
      }
      if (e.kind === "dimensionar" && e.need === "subnets") {
        expect(Number(steps.needSubnets.fewerPower)).toBeLessThan(e.count);
        expect(Number(steps.needSubnets.power)).toBeGreaterThanOrEqual(e.count);
        const bits = borrowedBitsFor(e.count);
        expect(steps.subnetPrefix).toEqual({ base: e.base, bits, prefix: e.base + bits, usable: 2 ** (32 - e.base - bits) - 2 });
      }
      if (e.kind === "mascara") expect(steps.maskResult.mask).toBe(maskOf(e.prefix));
      if (e.kind === "wildcard") {
        const wildcard = ipv4(2 ** (32 - e.prefix) - 1);
        expect(steps.wcMeaning).toEqual({ network: ipv4(e.network), wildcard, prefix: e.prefix });
        if (e.ask === "wildcard") {
          expect(steps.wcSubtract.wildcard).toBe(wildcard);
          // "(255 − a).(255 − b)…" really adds up to the wildcard.
          const computed = String(steps.wcSubtract.subtraction).match(/255 − (\d+)/g)!.map((part) => 255 - Number(part.split(" − ")[1]));
          expect(computed.join(".")).toBe(wildcard);
        } else {
          expect(steps.wcInvert.mask).toBe(maskOf(e.prefix));
          const computed = String(steps.wcInvert.subtraction).match(/255 − (\d+)/g)!.map((part) => 255 - Number(part.split(" − ")[1]));
          expect(computed.join(".")).toBe(maskOf(e.prefix));
          expect(steps.wcPrefix).toEqual({ mask: maskOf(e.prefix), prefix: e.prefix });
        }
      }
      if (e.kind === "vlsm") {
        const all = explain(e);
        const solution = expectedSolution(e);
        const rows = all.filter((step) => step.key === "vlsmRow");
        expect(rows).toHaveLength(e.hosts.length);
        // Rows come largest first and match the solution.
        const hostsInOrder = rows.map((step) => Number(step.values.hosts));
        expect(hostsInOrder).toEqual([...e.hosts].sort((a, b) => b - a));
        for (const { values } of rows) {
          const row = String(values.name).charCodeAt(0) - 65;
          expect(e.hosts[row]).toBe(values.hosts);
          expect(`/${values.prefix}`).toBe(solution[`${row}.prefix`]);
          expect(values.network).toBe(solution[`${row}.network`]);
          expect(values.first).toBe(solution[`${row}.firstHost`]);
          expect(values.last).toBe(solution[`${row}.lastHost`]);
          expect(values.size).toBe(2 ** (32 - Number(values.prefix)));
          expect(values.total).toBe(Number(values.hosts) + 2);
          // The block is the smallest power of two that holds hosts + 2.
          expect(Number(values.size)).toBeGreaterThanOrEqual(Number(values.total));
          if (Number(values.size) > 4) expect(Number(values.size) / 2).toBeLessThan(Number(values.total));
          expect(parseIp(String(values.broadcast))).toBe(parseIp(String(values.network))! + Number(values.size) - 1);
        }
        expect(steps.vlsmSort.order).toBe(rows.map((step) => `${step.values.name} (${step.values.hosts})`).join(", "));
        const end = e.network + 2 ** (32 - e.base) - 1;
        const lastBroadcast = parseIp(String(rows[rows.length - 1].values.broadcast))!;
        if (lastBroadcast < end) expect(steps.vlsmFree).toEqual({ from: ipv4(lastBroadcast + 1), to: ipv4(end) });
        else expect(steps.vlsmFree).toBeUndefined();
      }
      if (e.kind === "misma-red") {
        expect(steps.compare.netA).toBe(ipv4(networkOf(e.a, e.prefix)));
        expect(steps.compare.netB).toBe(ipv4(networkOf(e.b, e.prefix)));
        expect("same" in steps).toBe(networkOf(e.a, e.prefix) === networkOf(e.b, e.prefix));
      }
    }
  });
});

/* ---------- Checking answers ---------- */

function nearMisses(e: Exercise, expected: string): string[] {
  const out = new Set<string>();
  const address = parseIp(expected);
  if (address !== null) {
    for (let p = 8; p <= 30; p++) {
      out.add(ipv4((address + 2 ** (32 - p)) % 2 ** 32));
      out.add(ipv4((address - 2 ** (32 - p) + 2 ** 32) % 2 ** 32));
      out.add(maskOf(p));
    }
    for (const d of [1, -1, 2, -2, 256, -256]) out.add(ipv4((address + d + 2 ** 32) % 2 ** 32));
    for (const value of Object.values(expectedSolution(e))) out.add(value);
  } else if (expected.startsWith("/")) {
    const p = Number(expected.slice(1));
    for (const d of [-2, -1, 1, 2]) out.add(`/${p + d}`);
    out.add(maskOf(p));
  } else if (/^\d+$/.test(expected)) {
    const n = Number(expected);
    for (const d of [-2, -1, 1, 2]) out.add(String(n + d));
  } else {
    out.add(expected === "true" ? "false" : "true");
  }
  out.delete(expected);
  return [...out].filter((value) => !(address !== null && parseIp(value) === address));
}

describe("answer checking", { timeout: 60_000 }, () => {
  const checked = generated(80, 8080);

  it("never accepts a near miss (off by one, a neighbouring block, the wrong prefix…)", () => {
    for (const { exercise } of checked) {
      const solution = expectedSolution(exercise);
      for (const { id } of fieldsOf(exercise)) {
        for (const wrong of nearMisses(exercise, solution[id])) {
          const result = check(exercise, { ...solution, [id]: wrong })[id];
          expect(result, `${JSON.stringify(exercise)} ${id}="${wrong}"`).not.toBe("correct");
        }
      }
    }
  });

  it("accepts every reasonable way of writing the right answer", () => {
    for (const { exercise } of checked) {
      const solution = expectedSolution(exercise);
      for (const { id: field } of fieldsOf(exercise)) {
        const right = solution[field];
        const variants = right.includes(".")
          ? [right, right.replace(/\./g, ","), ` ${right} `, right.split(".").map((o) => o.padStart(3, "0")).join("."), right.replace(/\./g, " . ")]
          : right.startsWith("/")
            ? [right, right.slice(1), `/ ${right.slice(1)}`]
            : /^\d+$/.test(right)
              ? [right, Number(right).toLocaleString("en-US"), Number(right).toLocaleString("en-US").replace(/,/g, ".")]
              : [right];
        for (const variant of variants) expect(check(exercise, { ...solution, [field]: variant })[field], `"${variant}"`).toBe("correct");
      }
    }
  });

  it("fuzz: random text is judged exactly like an independent reference", () => {
    const random = seededRandom(4242);
    const alphabet = "0123456789.,/ \t-a١";
    const pieces = ["192", "168", "255", "0", "000", "256", "10", "24", "30", ".", ",", "/", " "];
    const readAddress = (text: string) => {
      const parts = text.trim().replace(/\s*[.,]\s*/g, ".").split(".");
      return parts.length === 4 && parts.every((part) => /^\d{1,3}$/.test(part) && Number(part) <= 255)
        ? parts.reduce((total, part) => total * 256 + Number(part), 0)
        : null;
    };
    for (let n = 0; n < 40000; n++) {
      const { exercise } = checked[n % checked.length];
      const solution = expectedSolution(exercise);
      const fields = fieldsOf(exercise);
      const { id: field, type } = fields[n % fields.length];
      let text = "";
      for (let i = Math.floor(random() * 16); i > 0; i--) {
        text += random() < 0.5 ? alphabet[Math.floor(random() * alphabet.length)] : pieces[Math.floor(random() * pieces.length)];
      }
      if (random() < 0.3) {
        const at = Math.floor(random() * (solution[field].length + 1));
        text = solution[field].slice(0, at) + alphabet[Math.floor(random() * alphabet.length)] + solution[field].slice(at);
      }
      const expected = solution[field];
      const trimmed = text.trim();
      let reference: string;
      if (trimmed === "") reference = "empty";
      else if (type === "yesno") reference = trimmed === "true" || trimmed === "false" ? (trimmed === expected ? "correct" : "wrong") : "invalid";
      else if (field === "hosts") {
        const digits = /^\d+$/.test(trimmed) ? trimmed : /^\d{1,3}([.,\s]\d{3})+$/.test(trimmed) ? trimmed.replace(/\D/g, "") : null;
        reference = digits === null ? "invalid" : String(Number(digits)) === expected ? "correct" : "wrong";
      } else if (type === "prefix") {
        const match = /^\/?\s*(\d{1,2})$/.exec(trimmed);
        reference = !match || Number(match[1]) > 32 ? "invalid" : `/${Number(match[1])}` === expected ? "correct" : "wrong";
      } else {
        const value = readAddress(text);
        reference = value === null ? "invalid" : ipv4(value) === expected ? "correct" : "wrong";
      }
      expect(check(exercise, { [field]: text })[field], `${field} ${JSON.stringify(text)} (solution ${expected})`).toBe(reference);
    }
  });
});

it("the independent helpers agree with known textbook values", () => {
  expect(ipv4(parseIp("172.20.77.9")!)).toBe("172.20.77.9");
  expect(ipv4(networkOf(parseIp("172.20.77.9")!, 19))).toBe("172.20.64.0");
  expect(maskOf(27)).toBe("255.255.255.224");
  expect(smallestPrefixFor(50)).toBe(26);
  expect(borrowedBitsFor(5)).toBe(3);
  expect(formatIp(parseIp("10.0.0.1")!)).toBe("10.0.0.1");
});
