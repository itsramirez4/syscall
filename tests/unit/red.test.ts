import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { describe, expect, it } from "vitest";
import { SPLIT_LIMIT, addressKind, ipClass, parseCalcInput, splitSubnets, subnetFacts } from "@/features/tools/red/calculator";
import { MAX_VALUE, formatNumber, groupedBinary, ipNotations, parseAnyIp, parseNumber, type Base } from "@/features/tools/red/convert";
import { findVendor, macFacts, parseMac, vendorLookup } from "@/features/tools/red/mac";
import { portDescriptions } from "@/features/tools/red/portDescriptions";
import { portRange, portTags, ports, searchPorts } from "@/features/tools/red/ports";
import { seededRandom } from "@/features/tools/subnetting/exercises";
import { formatIp, parseIp } from "@/lib/math/ipv4";

/* Independent arithmetic: plain numbers, no bit operations, no code from src/. */
const ipv4 = (n: number) => [24, 16, 8, 0].map((shift) => Math.floor(n / 2 ** shift) % 256).join(".");
const net = (ip: number, p: number) => Math.floor(ip / 2 ** (32 - p)) * 2 ** (32 - p);
const ip = (text: string) => parseIp(text)!;

describe("subnet calculator", () => {
  it("reads what people type", () => {
    expect(parseCalcInput("192.168.1.10/24")).toEqual({ ip: ip("192.168.1.10"), prefix: 24 });
    expect(parseCalcInput(" 10.0.0.1 255.255.255.0 ")).toEqual({ ip: ip("10.0.0.1"), prefix: 24 });
    expect(parseCalcInput("10.0.0.1/255.255.255.128")).toEqual({ ip: ip("10.0.0.1"), prefix: 25 });
    expect(parseCalcInput("172,16,5,4/20")).toEqual({ ip: ip("172.16.5.4"), prefix: 20 });
    expect(parseCalcInput("192.168.001.010/24")).toEqual({ ip: ip("192.168.1.10"), prefix: 24 });
    expect(parseCalcInput("8.8.8.8 /8")).toEqual({ ip: ip("8.8.8.8"), prefix: 8 });
    expect(parseCalcInput("1.2.3.4 24")).toEqual({ ip: ip("1.2.3.4"), prefix: 24 });
    expect(parseCalcInput("1.2.3.4")).toEqual({ ip: ip("1.2.3.4"), prefix: 32 });
    expect(parseCalcInput("")).toEqual({ error: "empty" });
    expect(parseCalcInput("1.2.3.4/")).toEqual({ error: "prefix" });
    expect(parseCalcInput("1.2.3.4/33")).toEqual({ error: "prefix" });
    expect(parseCalcInput("1.2.3.4 255.0.255.0")).toEqual({ error: "mask" });
    expect(parseCalcInput("300.1.1.1/8")).toEqual({ error: "address" });
    expect(parseCalcInput("hola")).toEqual({ error: "address" });
  });

  it("matches independent arithmetic for every prefix from /0 to /32", () => {
    const random = seededRandom(17);
    for (let p = 0; p <= 32; p++) {
      for (const address of [0, 2 ** 32 - 1, ...Array.from({ length: 300 }, () => Math.floor(random() * 2 ** 32))]) {
        const facts = subnetFacts({ ip: address, prefix: p });
        const network = net(address, p);
        const size = 2 ** (32 - p);
        expect(formatIp(facts.network)).toBe(ipv4(network));
        expect(formatIp(facts.broadcast)).toBe(ipv4(network + size - 1));
        expect(formatIp(facts.mask)).toBe(ipv4(2 ** 32 - size));
        expect(formatIp(facts.wildcard)).toBe(ipv4(size - 1));
        expect(facts.addresses).toBe(size);
        // /31 point-to-point (RFC 3021) and /32 single host keep every address.
        expect(facts.hosts).toBe(p === 32 ? 1 : p === 31 ? 2 : size - 2);
        expect(formatIp(facts.firstHost)).toBe(ipv4(p >= 31 ? network : network + 1));
        expect(formatIp(facts.lastHost)).toBe(ipv4(p >= 31 ? network + size - 1 : network + size - 2));
      }
    }
    expect(subnetFacts({ ip: ip("192.168.1.0"), prefix: 24 }).role).toBe("network");
    expect(subnetFacts({ ip: ip("192.168.1.255"), prefix: 24 }).role).toBe("broadcast");
    expect(subnetFacts({ ip: ip("192.168.1.7"), prefix: 24 }).role).toBe("host");
    expect(subnetFacts({ ip: ip("10.0.0.0"), prefix: 31 }).role).toBe("pointToPoint");
    expect(subnetFacts({ ip: ip("10.0.0.1"), prefix: 32 }).role).toBe("single");
  });

  it("names special ranges at their edges", () => {
    const cases: Array<[string, string]> = [
      ["9.255.255.255", "public"], ["10.0.0.0", "private"], ["10.255.255.255", "private"], ["11.0.0.0", "public"],
      ["100.63.255.255", "public"], ["100.64.0.0", "cgnat"], ["100.127.255.255", "cgnat"], ["100.128.0.0", "public"],
      ["127.0.0.1", "loopback"], ["169.254.10.1", "linkLocal"], ["172.15.255.255", "public"], ["172.16.0.0", "private"],
      ["172.31.255.255", "private"], ["172.32.0.0", "public"], ["192.0.2.55", "documentation"], ["192.168.0.0", "private"],
      ["192.169.0.0", "public"], ["198.18.0.1", "benchmarking"], ["198.20.0.0", "public"], ["203.0.113.9", "documentation"],
      ["0.0.0.0", "thisNetwork"], ["224.0.0.1", "multicast"], ["239.255.255.255", "multicast"], ["240.0.0.1", "reserved"],
      ["255.255.255.254", "reserved"], ["255.255.255.255", "limitedBroadcast"], ["8.8.8.8", "public"],
    ];
    for (const [address, kind] of cases) expect(addressKind(ip(address)).kind, address).toBe(kind);
    expect([ip("10.0.0.1"), ip("128.0.0.1"), ip("192.0.0.1"), ip("224.0.0.1"), ip("240.0.0.1")].map(ipClass)).toEqual(["A", "B", "C", "D", "E"]);
  });

  it("splits into subnets, exact count and capped list", () => {
    const split = splitSubnets(ip("192.168.1.0"), 24, 26);
    expect(split.count).toBe(4);
    expect(split.subnets.map((s) => `${formatIp(s.network)}-${formatIp(s.broadcast)}`)).toEqual([
      "192.168.1.0-192.168.1.63", "192.168.1.64-192.168.1.127", "192.168.1.128-192.168.1.191", "192.168.1.192-192.168.1.255",
    ]);
    const big = splitSubnets(ip("10.0.0.0"), 8, 24);
    expect(big.count).toBe(65536);
    expect(big.subnets).toHaveLength(SPLIT_LIMIT);
    expect(formatIp(big.subnets.at(-1)!.network)).toBe("10.0.255.0");
    expect(splitSubnets(ip("10.0.0.0"), 24, 24).count).toBe(0);
    // Splitting from a host address still starts at the network.
    expect(formatIp(splitSubnets(ip("192.168.1.77"), 24, 25).subnets[0].network)).toBe("192.168.1.0");
  });
});

describe("converters", () => {
  const all: Base[] = ["dec", "bin", "hex", "oct"];

  it("round-trips random numbers up to 128 bits in every base", () => {
    const random = seededRandom(5);
    for (let i = 0; i < 2000; i++) {
      let v = BigInt(0);
      for (let b = 1 + Math.floor(random() * 128); b > 0; b--) v = v * BigInt(2) + BigInt(random() < 0.5 ? 0 : 1);
      for (const base of all) expect(parseNumber(formatNumber(v, base), base)).toBe(v);
      expect(formatNumber(v, "dec")).toBe(v.toString());
    }
  });

  it("accepts prefixes and separators, rejects digits of other bases and huge values", () => {
    expect(parseNumber("0xC0A8", "hex")).toBe(BigInt(49320));
    expect(parseNumber("c0:a8", "hex")).toBe(BigInt(49320));
    expect(parseNumber("0b1100 0000", "bin")).toBe(BigInt(192));
    expect(parseNumber("0o17", "oct")).toBe(BigInt(15));
    expect(parseNumber("1.000.000", "dec")).toBe(BigInt(1000000));
    for (const [text, base] of [["12", "bin"], ["8", "oct"], ["g", "hex"], ["", "dec"], ["-5", "dec"], ["1e5", "dec"]] as const) {
      expect(parseNumber(text, base), `${text} ${base}`).toBeNull();
    }
    expect(parseNumber(MAX_VALUE.toString(), "dec")).toBe(MAX_VALUE);
    expect(parseNumber((MAX_VALUE + BigInt(1)).toString(), "dec")).toBeNull();
    expect(formatNumber(BigInt(49320), "hex")).toBe("C0A8");
    expect(formatNumber(BigInt(255), "bin")).toBe("11111111");
    expect(formatNumber(BigInt(8), "oct")).toBe("10");
    expect(groupedBinary(BigInt(192))).toBe("1100 0000");
    expect(groupedBinary(BigInt(5))).toBe("0000 0101");
  });

  it("converts IPv4 between notations, both ways", () => {
    expect(ipNotations(ip("192.168.1.10"))).toEqual({
      dotted: "192.168.1.10",
      integer: "3232235786",
      hex: "0xC0A8010A",
      hexDotted: "C0.A8.01.0A",
      binary: "11000000.10101000.00000001.00001010",
    });
    const random = seededRandom(8);
    for (let i = 0; i < 2000; i++) {
      const address = Math.floor(random() * 2 ** 32);
      const n = ipNotations(address);
      for (const form of [n.dotted, n.integer, n.hex, n.binary]) expect(parseAnyIp(form)).toBe(address);
    }
    expect(parseAnyIp("192,168,001,010")).toBe(ip("192.168.1.10"));
    expect(parseAnyIp("4294967296")).toBeNull();
    expect(parseAnyIp("0x1FFFFFFFF")).toBeNull();
    expect(parseAnyIp("11000000.10101000.00000001")).toBeNull();
  });
});

describe("MAC addresses", () => {
  it("reads every usual notation and rejects mixed or short ones", () => {
    const expected = [0x00, 0x1a, 0x2b, 0x3c, 0x4d, 0x5e];
    for (const text of ["00:1A:2B:3C:4D:5E", "00-1a-2b-3c-4d-5e", "001a.2b3c.4d5e", "001A2B3C4D5E", "00 1a 2b 3c 4d 5e", " 00:1a:2b:3c:4d:5e "]) {
      expect(parseMac(text), text).toEqual(expected);
    }
    for (const text of ["00:1A-2B:3C:4D:5E", "00:1A:2B:3C:4D", "00:1A:2B:3C:4D:5G", "0:1A:2B:3C:4D:5E", "001A2B3C4D5E7", ""]) {
      expect(parseMac(text), text).toBeNull();
    }
  });

  it("reads the I/G and U/L bits and writes every notation", () => {
    const unicast = macFacts(parseMac("B8:27:EB:12:34:56")!);
    expect([unicast.multicast, unicast.local, unicast.broadcast]).toEqual([false, false, false]);
    expect(unicast.formats).toEqual({ colon: "B8:27:EB:12:34:56", hyphen: "B8-27-EB-12-34-56", cisco: "b827.eb12.3456", bare: "B827EB123456" });
    expect(macFacts(parseMac("01:00:5E:00:00:01")!).multicast).toBe(true); // IPv4 multicast
    expect(macFacts(parseMac("DA:A1:19:00:00:01")!).local).toBe(true); // random "private" MAC
    expect(macFacts(parseMac("FF:FF:FF:FF:FF:FF")!)).toMatchObject({ broadcast: true, multicast: true, local: true });
  });

  it("finds the most specific vendor in the IEEE registry (MA-S, then MA-M, then MA-L)", () => {
    const require = createRequire(import.meta.url);
    const registry = JSON.parse(readFileSync(require.resolve("oui-data"), "utf8")) as Record<string, string>;
    // Build the shard exactly as scripts/build-oui.mjs does.
    const shardFor = (file: string) =>
      Object.fromEntries(
        Object.entries(registry)
          .filter(([prefix]) => prefix.startsWith(file))
          .map(([prefix, entry]) => [prefix.slice(3), entry.split("\n")[0].trim()]),
      );
    const lookup = (mac: string) => {
      const facts = macFacts(parseMac(mac)!);
      const { file, keys } = vendorLookup(facts);
      return findVendor(shardFor(file), keys);
    };
    expect(lookup("00:00:0C:12:34:56")).toEqual({ vendor: "Cisco Systems, Inc", prefixLength: 6 });
    expect(lookup("B8:27:EB:00:00:01")?.vendor).toMatch(/Raspberry Pi/);
    // Small blocks inside an IEEE parent resolve to the small vendor, not to the IEEE.
    const small = Object.keys(registry).find((prefix) => prefix.length === 9)!;
    const mac = `${small}000`.match(/../g)!.join(":");
    expect(lookup(mac)).toEqual({ vendor: registry[small].split("\n")[0].trim(), prefixLength: 9 });
    const medium = Object.keys(registry).find((prefix) => prefix.length === 7)!;
    expect(lookup(`${medium}00000`.match(/../g)!.join(":"))?.prefixLength).toBe(7);
  });
});

describe("ports", () => {
  it("are well formed: unique ids, valid numbers, a description and known tags for each", () => {
    expect(new Set(ports.map((p) => p.id)).size).toBe(ports.length);
    for (const port of ports) {
      expect(port.port).toBeGreaterThanOrEqual(0);
      expect(port.port).toBeLessThanOrEqual(65535);
      if (port.to !== undefined) expect(port.to).toBeGreaterThan(port.port);
      expect(portDescriptions[port.id]?.length, port.id).toBeGreaterThan(20);
      for (const tag of port.tags) expect(portTags).toContain(tag);
    }
    expect(Object.keys(portDescriptions).sort()).toEqual(ports.map((p) => p.id).sort());
    // Sorted by number, as shown.
    expect(ports.map((p) => p.port)).toEqual([...ports.map((p) => p.port)].sort((a, b) => a - b));
  });

  it("keeps the textbook facts right", () => {
    const byId = Object.fromEntries(ports.map((p) => [p.id, p]));
    expect([byId.ssh.port, byId.http.port, byId.https.port, byId.rdp.port, byId.dns.port, byId.smb.port]).toEqual([22, 80, 443, 3389, 53, 445]);
    expect([byId.dhcp.port, byId.dhcp.to, byId.dhcp.transport]).toEqual([67, 68, "UDP"]);
    expect([byId.ftp.port, byId.ftp.to, byId.ftp.transport]).toEqual([20, 21, "TCP"]);
    expect([byId.ntp.transport, byId.snmp.transport, byId.tftp.transport, byId.syslog.transport]).toEqual(["UDP", "UDP", "UDP", "UDP"]);
    expect([byId.imaps.port, byId.pop3s.port, byId.ldaps.port, byId.submission.port, byId.smtps.port]).toEqual([993, 995, 636, 587, 465]);
    expect(byId.telnet.risky && byId.rdp.risky && byId.smb.risky).toBe(true);
  });

  it("searches by number (pairs included), by text without accents, and by category", () => {
    expect(searchPorts("443", portDescriptions).map((p) => p.id)).toEqual(["https"]);
    expect(searchPorts("21", portDescriptions).map((p) => p.id)).toEqual(["ftp"]);
    expect(searchPorts("990", portDescriptions).map((p) => p.id)).toEqual(["ftps"]);
    expect(searchPorts("SSH", portDescriptions).map((p) => p.id)).toContain("ssh");
    // Accents and case do not matter: "conexión" finds "conexion" and the other way round.
    const plain = searchPorts("monitorizacion", portDescriptions).map((p) => p.id);
    expect(plain.length).toBeGreaterThan(3);
    expect(searchPorts("MONITORIZACIÓN", portDescriptions).map((p) => p.id)).toEqual(plain);
    expect(searchPorts("catálogo", portDescriptions).map((p) => p.id)).toEqual(searchPorts("catalogo", portDescriptions).map((p) => p.id));
    expect(searchPorts("", portDescriptions, "bbdd").every((p) => p.tags.includes("bbdd"))).toBe(true);
    expect(searchPorts("49999", portDescriptions)).toEqual([]);
    expect([portRange(0), portRange(1023), portRange(1024), portRange(49151), portRange(49152), portRange(65535), portRange(65536), portRange(-1)]).toEqual([
      "system", "system", "user", "user", "dynamic", "dynamic", null, null,
    ]);
  });
});

describe("port pages", async () => {
  const { checkCommands, mainNumber, numbersOf, portByNumber, relatedPorts } = await import("@/features/tools/red/portPages");
  const { ports } = await import("@/features/tools/red/ports");

  it("every number of every range leads to its port, and the main number is inside the range", () => {
    for (const port of ports) {
      for (const n of numbersOf(port)) expect(portByNumber(n)?.id).toBe(port.id);
      expect(numbersOf(port)).toContain(mainNumber(port));
    }
    expect(numbersOf(ports.find((p) => p.id === "netbios")!)).toEqual([137, 138, 139]);
    expect(mainNumber(ports.find((p) => p.id === "ftp")!)).toBe(21);
    expect(portByNumber(4)).toBeUndefined();
  });

  it("main numbers are unique, so no two ports share a page", () => {
    const mains = ports.map(mainNumber);
    expect(new Set(mains).size).toBe(mains.length);
  });

  it("gives exact-port commands for the port's transports only", () => {
    const tcp = checkCommands(ports.find((p) => p.id === "ssh")!);
    expect(tcp.local.map((c) => c.command)).toEqual(["ss -tlnp 'sport = :22'", "Get-NetTCPConnection -LocalPort 22 -State Listen"]);
    expect(tcp.remote.every((c) => c.transport === "TCP")).toBe(true);
    const udp = checkCommands(ports.find((p) => p.id === "ntp")!);
    expect(udp.local.map((c) => c.command)).toEqual(["ss -ulnp 'sport = :123'", "Get-NetUDPEndpoint -LocalPort 123"]);
    expect(udp.remote).toEqual([{ tool: "nmap", transport: "UDP", command: "sudo nmap -sU -p 123 192.168.1.10" }]);
    const both = checkCommands(ports.find((p) => p.id === "dns")!);
    expect(both.local).toHaveLength(4);
    expect(both.remote).toHaveLength(4);
    expect(checkCommands(ports.find((p) => p.id === "ftp")!).local[0].command).toBe("ss -tlnp 'sport = :21'");
  });

  it("related ports share a category and never include the port itself", () => {
    for (const port of ports) {
      const related = relatedPorts(port);
      expect(related.length).toBeGreaterThan(0);
      expect(related.length).toBeLessThanOrEqual(6);
      for (const other of related) {
        expect(other.id).not.toBe(port.id);
        expect(other.tags.some((tag) => port.tags.includes(tag))).toBe(true);
      }
    }
  });
});
