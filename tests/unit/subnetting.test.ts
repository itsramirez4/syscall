import { describe, expect, it } from "vitest";
import {
  bitsForSubnets,
  broadcastOf,
  formatIp,
  maskFromPrefix,
  networkOf,
  parseIp,
  parsePrefix,
  prefixForHosts,
  prefixFromMask,
  toBinary,
  usableHosts,
} from "@/lib/math/ipv4";
import {
  check,
  emptyStats,
  exerciseKinds,
  explain,
  generateExercise,
  levels,
  record,
  seededRandom,
  solve,
  weakestKind,
  type Exercise,
} from "@/features/tools/subnetting/exercises";
import es from "@/content/translations/es";
import en from "@/content/translations/en";

const ip = (text: string) => parseIp(text)!;

describe("ipv4", () => {
  it("parses dotted quads strictly", () => {
    expect(formatIp(ip(" 192.168.1.10 "))).toBe("192.168.1.10");
    expect(parseIp("255.255.255.255")).toBe(0xffffffff);
    for (const bad of ["192.168.1", "192.168.1.256", "192.168.01.1", "1.2.3.4.5", "a.b.c.d", ""]) {
      expect(parseIp(bad)).toBeNull();
    }
  });

  it("converts between prefixes and masks", () => {
    expect(formatIp(maskFromPrefix(0))).toBe("0.0.0.0");
    expect(formatIp(maskFromPrefix(20))).toBe("255.255.240.0");
    expect(formatIp(maskFromPrefix(27))).toBe("255.255.255.224");
    expect(formatIp(maskFromPrefix(32))).toBe("255.255.255.255");
    expect(prefixFromMask(ip("255.255.248.0"))).toBe(21);
    expect(prefixFromMask(ip("255.0.255.0"))).toBeNull();
    expect(parsePrefix("/26")).toBe(26);
    expect(parsePrefix(" 26 ")).toBe(26);
    expect(parsePrefix("/33")).toBeNull();
    expect(parsePrefix("26a")).toBeNull();
  });

  it("computes network, broadcast and hosts", () => {
    expect(formatIp(networkOf(ip("192.168.37.130"), 27))).toBe("192.168.37.128");
    expect(formatIp(broadcastOf(ip("192.168.37.130"), 27))).toBe("192.168.37.159");
    expect(formatIp(networkOf(ip("172.20.77.9"), 19))).toBe("172.20.64.0");
    expect(formatIp(broadcastOf(ip("172.20.77.9"), 19))).toBe("172.20.95.255");
    expect(usableHosts(30)).toBe(2);
    expect(usableHosts(24)).toBe(254);
    expect(toBinary(ip("192.168.1.0"))).toBe("11000000.10101000.00000001.00000000");
  });

  it("sizes subnets for hosts and for a number of subnets", () => {
    expect(prefixForHosts(2)).toBe(30);
    expect(prefixForHosts(30)).toBe(27);
    expect(prefixForHosts(31)).toBe(26);
    expect(prefixForHosts(254)).toBe(24);
    expect(prefixForHosts(255)).toBe(23);
    expect(bitsForSubnets(2)).toBe(1);
    expect(bitsForSubnets(5)).toBe(3);
    expect(bitsForSubnets(8)).toBe(3);
  });
});

describe("subnetting exercises", () => {
  const all: Exercise[] = [];
  const random = seededRandom(2026);
  for (const kind of exerciseKinds) {
    for (const level of levels) {
      for (let i = 0; i < 200; i++) all.push(generateExercise(kind, level, random));
    }
  }

  it("are deterministic for a seed", () => {
    expect(generateExercise("subred", "facil", seededRandom(1))).toEqual(generateExercise("subred", "facil", seededRandom(1)));
  });

  it("only ask for hosts that are neither network nor broadcast, with prefixes up to /30", () => {
    for (const exercise of all) {
      if (exercise.kind === "subred") {
        expect(exercise.prefix).toBeLessThanOrEqual(30);
        expect(exercise.ip).not.toBe(networkOf(exercise.ip, exercise.prefix));
        expect(exercise.ip).not.toBe(broadcastOf(exercise.ip, exercise.prefix));
      }
      if (exercise.kind === "misma-red") {
        for (const address of [exercise.a, exercise.b]) {
          expect(address).not.toBe(networkOf(address, exercise.prefix));
          expect(address).not.toBe(broadcastOf(address, exercise.prefix));
        }
        expect(exercise.a).not.toBe(exercise.b);
      }
      if (exercise.kind === "dimensionar") {
        const prefix = Number(solve(exercise).prefix.slice(1));
        expect(prefix).toBeGreaterThanOrEqual(8);
        expect(prefix).toBeLessThanOrEqual(30);
      }
    }
  });

  it("produce both answers in same-network questions", () => {
    const answers = new Set(all.filter((exercise) => exercise.kind === "misma-red").map((exercise) => solve(exercise).same));
    expect(answers).toEqual(new Set(["true", "false"]));
  });

  it("accept their own solution and reject a wrong one", () => {
    for (const exercise of all) {
      const solution = solve(exercise);
      expect(Object.values(check(exercise, solution))).not.toContain("wrong");
      expect(Object.values(check(exercise, solution))).not.toContain("invalid");
    }
    const exercise: Exercise = { kind: "subred", ip: ip("192.168.37.130"), prefix: 27 };
    expect(
      check(exercise, {
        network: "192.168.37.128",
        broadcast: "192.168.37.160",
        firstHost: "192.168.37",
        lastHost: " 192.168.37.158 ",
        hosts: "030",
      }),
    ).toEqual({ network: "correct", broadcast: "wrong", firstHost: "invalid", lastHost: "correct", hosts: "correct" });
  });

  it("forgive commas, spaces around dots, leading zeros and thousands separators", () => {
    const exercise: Exercise = { kind: "subred", ip: ip("10.1.2.3"), prefix: 16 };
    expect(
      check(exercise, {
        network: "10,1,0,0",
        broadcast: "010.001.255.255",
        firstHost: "10. 1 .0.1",
        lastHost: "10.1.255.254",
        hosts: "65.534",
      }),
    ).toEqual({ network: "correct", broadcast: "correct", firstHost: "correct", lastHost: "correct", hosts: "correct" });
    for (const hosts of ["65534", "65,534", "65 534"]) expect(check(exercise, { hosts }).hosts).toBe("correct");
    expect(check(exercise, { hosts: "6.5534" }).hosts).toBe("invalid");
    expect(check(exercise, { network: "10.1.0.0.0" }).network).toBe("invalid");
    expect(check(exercise, { network: "0010.1.0.0" }).network).toBe("invalid");
    const mask: Exercise = { kind: "mascara", prefix: 24, ask: "mask" };
    expect(check(mask, { answer: "255,255,255,000" })).toEqual({ answer: "correct" });
    expect(check(mask, { answer: "/24" })).toEqual({ answer: "invalid" });
  });

  it("accept prefixes with or without the slash", () => {
    const exercise: Exercise = { kind: "dimensionar", need: "hosts", count: 50 };
    expect(check(exercise, { prefix: "26" })).toEqual({ prefix: "correct" });
    expect(check(exercise, { prefix: "/26" })).toEqual({ prefix: "correct" });
    expect(check(exercise, { prefix: "/27" })).toEqual({ prefix: "wrong" });
    expect(check(exercise, { prefix: "  " })).toEqual({ prefix: "empty" });
    expect(check(exercise, {})).toEqual({ prefix: "empty" });
  });

  it("explain the block-size method with the right numbers", () => {
    const steps = explain({ kind: "subred", ip: ip("192.168.37.130"), prefix: 27 });
    expect(steps.map((step) => step.key)).toEqual(["mask", "block", "range", "networkBroadcast", "hosts"]);
    expect(steps[1].values).toMatchObject({ octet: "4", maskOctet: 224, block: 32 });
    expect(steps[2].values).toMatchObject({ value: 130, start: 128, end: 159 });
    expect(explain({ kind: "mascara", prefix: 20, ask: "mask" })[2].values).toMatchObject({ ones: 4, value: 240 });
    expect(explain({ kind: "subred", ip: ip("10.200.3.4"), prefix: 8 }).map((step) => step.key)).toEqual([
      "mask",
      "boundary",
      "hostOctets",
      "hosts",
    ]);
    expect(explain({ kind: "subred", ip: ip("172.20.77.9"), prefix: 19 }).map((step) => step.key)).toContain("afterOctets");
    expect(explain({ kind: "mascara", prefix: 9, ask: "mask" }).map((step) => step.key)).toContain("maskPartialOne");
  });

  it("every explanation step has a text in both dictionaries", () => {
    const keys = new Set(all.flatMap((exercise) => explain(exercise).map((step) => step.key)));
    for (const key of keys) {
      expect(Object.hasOwn(es.tools.subnetting.explain, key), key).toBe(true);
      expect(Object.hasOwn(en.tools.subnetting.explain, key), key).toBe(true);
    }
  });
});

describe("trainer statistics", () => {
  it("tracks streaks and the weakest kind", () => {
    let stats = emptyStats();
    for (const correct of [true, true, true, false]) stats = record(stats, "subred", correct);
    for (const correct of [false, false, true]) stats = record(stats, "mascara", correct);
    expect(stats.streak).toBe(1);
    expect(stats.best).toBe(3);
    expect(stats.byKind.subred).toEqual({ correct: 3, total: 4 });
    expect(weakestKind(stats)).toBe("mascara");
    expect(weakestKind(record(emptyStats(), "subred", false))).toBeNull();
    // Doing well everywhere still points at the relatively weakest type.
    let good = emptyStats();
    for (const correct of [true, true, true, true]) good = record(good, "mascara", correct);
    for (const correct of [true, true, false]) good = record(good, "dimensionar", correct);
    expect(weakestKind(good)).toBe("dimensionar");
  });
});
