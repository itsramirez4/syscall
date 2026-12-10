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

describe("ipv6", async () => {
  const v6 = await import("@/features/tools/red/ipv6");
  const big = (n: number | string) => BigInt(n);

  it("parses every textual form and rejects malformed ones", () => {
    expect(v6.parseIpv6Address("::")).toBe(big(0));
    expect(v6.parseIpv6Address("::1")).toBe(big(1));
    expect(v6.parseIpv6Address("2001:DB8::1")).toBe(v6.parseIpv6Address("2001:0db8:0000:0000:0000:0000:0000:0001"));
    expect(v6.parseIpv6Address("::ffff:192.0.2.1")).toBe((big(0xffff) << big(32)) | big(0xc0000201));
    for (const bad of ["", ":::", "1::2::3", "12345::", "1:2:3:4:5:6:7", "1:2:3:4:5:6:7::8", "::ffff:01.2.3.4", "1.2.3.4", "::1:"]) {
      expect(v6.parseIpv6Address(bad), bad).toBeNull();
    }
  });

  it("reads prefix, brackets and zone; no prefix means /128", () => {
    expect(v6.parseIpv6Input("[fe80::1%eth0]/64")).toEqual({ address: v6.parseIpv6Address("fe80::1"), prefix: 64, zone: "eth0" });
    expect(v6.parseIpv6Input("2001:db8::1")).toMatchObject({ prefix: 128, zone: null });
    expect(v6.parseIpv6Input("2001:db8::1/129")).toEqual({ error: "prefix" });
    expect(v6.parseIpv6Input("2001:db8::1/")).toEqual({ error: "prefix" });
    expect(v6.parseIpv6Input("2001:db8::g")).toEqual({ error: "address" });
    expect(v6.parseIpv6Input("  ")).toEqual({ error: "empty" });
    expect(v6.parseIpv6Input("fe80::1%")).toEqual({ error: "address" });
    expect(v6.parseIpv6Input("fe80::1%et h0")).toEqual({ error: "address" });
  });

  it("compresses as RFC 5952 says", () => {
    const c = (text: string) => v6.compressIpv6(v6.parseIpv6Address(text)!);
    expect(c("2001:0db8:0000:0000:0001:0000:0000:0001")).toBe("2001:db8::1:0:0:1"); // first run on a tie
    expect(c("2001:db8:0:1:1:1:1:1")).toBe("2001:db8:0:1:1:1:1:1"); // one zero group is not shortened
    expect(c("1:0:0:2:0:0:0:3")).toBe("1:0:0:2::3"); // the longest run wins
    expect(c("0:0:0:0:0:0:0:0")).toBe("::");
    expect(c("::ffff:c000:201")).toBe("::ffff:192.0.2.1");
  });

  it("computes network, last address and size of 2001:db8:acad:10::1/62", () => {
    const a = v6.parseIpv6Address("2001:db8:acad:10::1")!;
    expect(v6.compressIpv6(v6.networkOf(a, 62))).toBe("2001:db8:acad:10::"); // 0x10 = 0b0001_0000: bits 62–63 already 0
    expect(v6.compressIpv6(v6.lastOf(a, 62))).toBe("2001:db8:acad:13:ffff:ffff:ffff:ffff");
    expect(v6.addressCount(62)).toBe(big(2) ** big(66));
    expect(v6.addressCount(0).toString()).toBe("340282366920938463463374607431768211456");
    expect(v6.groupDigits(big(2) ** big(64))).toBe("18.446.744.073.709.551.616");
  });

  it("classifies address types", () => {
    const k = (text: string) => v6.ipv6Kind(v6.parseIpv6Address(text)!).kind;
    expect(k("::")).toBe("unspecified");
    expect(k("fe80::1")).toBe("linkLocal");
    expect(k("febf::1")).toBe("linkLocal");
    expect(k("fec0::1")).toBe("siteLocal");
    expect(k("fd00::1")).toBe("uniqueLocal");
    expect(k("2001:db8::1")).toBe("documentation");
    expect(k("2a00:1450::1")).toBe("global");
    expect(k("4000::1")).toBe("reserved");
    expect(v6.multicastScope(v6.parseIpv6Address("ff02::1")!)).toBe(2);
    expect(v6.multicastScope(v6.parseIpv6Address("ff12::1")!)).toBe(2); // flags nibble (T=1) is not part of the scope
    expect(v6.multicastScope(v6.parseIpv6Address("2001:db8::1")!)).toBeNull();
  });

  it("recovers the MAC of an EUI-64 interface ID and builds the PTR name", () => {
    // MAC 00:1a:2b:3c:4d:5e → interface ID 021a:2bff:fe3c:4d5e (U/L bit flipped, ff:fe inserted).
    const a = v6.parseIpv6Address("fe80::21a:2bff:fe3c:4d5e")!;
    expect(v6.interfaceId(a)).toBe("021a:2bff:fe3c:4d5e");
    expect(v6.eui64Mac(a)).toBe("00:1a:2b:3c:4d:5e");
    expect(v6.eui64Mac(v6.parseIpv6Address("fe80::1")!)).toBeNull();
    expect(v6.reversePointer(v6.parseIpv6Address("2001:db8::1")!)).toBe(
      "1.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.8.b.d.0.1.0.0.2.ip6.arpa",
    );
  });

  it("splits into subnets, listing the first ones only", () => {
    const a = v6.parseIpv6Address("2001:db8:acad::")!;
    const split = v6.splitIpv6(a, 48, 64);
    expect(split.count).toBe(big(65536));
    expect(split.first).toHaveLength(v6.IPV6_SPLIT_SHOWN);
    expect(v6.compressIpv6(split.first[1])).toBe("2001:db8:acad:1::");
    expect(v6.splitIpv6(a, 64, 66).first.map(v6.compressIpv6)).toEqual([
      "2001:db8:acad::",
      "2001:db8:acad:0:4000::",
      "2001:db8:acad:0:8000::",
      "2001:db8:acad:0:c000::",
    ]);
  });
});

describe("cidr table", async () => {
  const { cidrRows } = await import("@/features/tools/red/cidr");
  const { formatIp } = await import("@/lib/math/ipv4");

  it("has /8 to /32 with mask, wildcard, size, hosts and block step, computed independently", () => {
    const rows = cidrRows();
    expect(rows.map((r) => r.prefix)).toEqual(Array.from({ length: 25 }, (_, i) => i + 8));
    for (const row of rows) {
      const hostBits = 32 - row.prefix;
      const maskOctets = [0, 1, 2, 3].map((i) => {
        const bits = Math.max(0, Math.min(8, row.prefix - 8 * i));
        return 256 - 2 ** (8 - bits);
      });
      expect(formatIp(row.mask)).toBe(maskOctets.join("."));
      expect(formatIp(row.wildcard)).toBe(maskOctets.map((o) => 255 - o).join("."));
      expect(row.addresses).toBe(2 ** hostBits);
      expect(row.hosts).toBe(row.prefix === 32 ? 1 : row.prefix === 31 ? 2 : 2 ** hostBits - 2);
      expect(row.step).toBe(2 ** (8 * row.octet - row.prefix));
    }
    expect(rows.find((r) => r.prefix === 26)).toMatchObject({ step: 64, octet: 4, hosts: 62 });
    expect(rows.find((r) => r.prefix === 20)).toMatchObject({ step: 16, octet: 3, hosts: 4094 });
  });
});

describe("client ip", async () => {
  const { clientIp } = await import("@/features/tools/red/clientIp");
  const from = (headers: Record<string, string>) => clientIp((name) => headers[name] ?? null);

  it("prefers x-real-ip, then the first x-forwarded-for entry", () => {
    expect(from({ "x-real-ip": "203.0.113.7", "x-forwarded-for": "198.51.100.1" })).toEqual({ ip: "203.0.113.7", version: 4 });
    expect(from({ "x-forwarded-for": "198.51.100.1, 10.0.0.1" })).toEqual({ ip: "198.51.100.1", version: 4 });
  });

  it("normalises IPv6 and unwraps IPv4-mapped addresses", () => {
    expect(from({ "x-real-ip": "2001:DB8:0:0::1" })).toEqual({ ip: "2001:db8::1", version: 6 });
    expect(from({ "x-real-ip": "::ffff:203.0.113.7" })).toEqual({ ip: "203.0.113.7", version: 4 });
  });

  it("ignores anything that is not an address", () => {
    expect(from({})).toBeNull();
    expect(from({ "x-real-ip": "<script>", "x-forwarded-for": "unknown" })).toBeNull();
    expect(from({ "x-real-ip": "999.1.1.1", "x-forwarded-for": "198.51.100.1" })).toEqual({ ip: "198.51.100.1", version: 4 });
  });
});

describe("vlsm planner", async () => {
  const { letter, parseRequests, planVlsm, rangeToBlocks } = await import("@/features/tools/red/vlsm");
  const { formatIp, parseIp } = await import("@/lib/math/ipv4");
  const ip = (text: string) => parseIp(text)!;

  it("reads names, bare numbers, commas and lines", () => {
    expect(parseRequests("Ventas 50\nRRHH: 25, 10\n  Enlace=2 hosts ")).toEqual([
      { name: "Ventas", hosts: 50 },
      { name: "RRHH", hosts: 25 },
      { name: "C", hosts: 10 },
      { name: "Enlace", hosts: 2 },
    ]);
    expect(parseRequests("VLAN 10 30")).toEqual([{ name: "VLAN 10", hosts: 30 }]);
    expect(parseRequests("  ")).toEqual({ error: "empty" });
    expect(parseRequests("Ventas 50\nmuchos")).toEqual({ error: "line", line: 2, text: "muchos" });
    expect(parseRequests("0")).toEqual({ error: "line", line: 1, text: "0" });
    expect(parseRequests(Array(65).fill("5").join(","))).toEqual({ error: "tooMany" });
    expect(parseRequests(Array(64).fill("5").join(","))).toHaveLength(64);
    expect([0, 25, 26, 701].map(letter)).toEqual(["A", "Z", "AA", "ZZ"]);
  });

  it("plans the textbook example 192.168.10.0/24 for 50, 25, 10 and 2 hosts", () => {
    const plan = planVlsm(ip("192.168.10.77"), 24, [
      { name: "A", hosts: 10 },
      { name: "B", hosts: 50 },
      { name: "C", hosts: 2 },
      { name: "D", hosts: 25 },
    ]);
    if (!plan.ok) throw new Error("should fit");
    expect(plan.rows.map((r) => `${r.name} ${formatIp(r.network)}/${r.prefix} ${formatIp(r.broadcast)} ${r.usable}`)).toEqual([
      "B 192.168.10.0/26 192.168.10.63 62",
      "D 192.168.10.64/27 192.168.10.95 30",
      "A 192.168.10.96/28 192.168.10.111 14",
      "C 192.168.10.112/30 192.168.10.115 2",
    ]);
    expect(plan.used).toBe(64 + 32 + 16 + 4);
    // Free space .116–.255 as aligned blocks: .116/30 (4), .120/29 (8), .128/25 (128).
    expect(plan.free.map((b) => `${formatIp(b.network)}/${b.prefix}`)).toEqual(["192.168.10.116/30", "192.168.10.120/29", "192.168.10.128/25"]);
  });

  it("keeps the written order for equal sizes and says when it does not fit", () => {
    const plan = planVlsm(ip("10.0.0.0"), 28, [
      { name: "X", hosts: 5 },
      { name: "Y", hosts: 6 },
    ]);
    expect(plan.ok && plan.rows.map((r) => r.name)).toEqual(["X", "Y"]);
    expect(planVlsm(ip("10.0.0.0"), 28, [{ name: "A", hosts: 15 }])).toEqual({ ok: false, network: ip("10.0.0.0"), prefix: 28, needed: 32, total: 16, suggestedPrefix: 27 });
    expect(planVlsm(ip("10.0.0.0"), 24, [{ name: "A", hosts: 200 }, { name: "B", hosts: 100 }])).toMatchObject({ ok: false, needed: 384, suggestedPrefix: 23 });
  });

  it("covers a free range with the fewest aligned blocks", () => {
    const blocks = (a: string, b: string) => rangeToBlocks(ip(a), ip(b)).map((x) => `${formatIp(x.network)}/${x.prefix}`);
    expect(blocks("10.0.0.0", "10.0.0.255")).toEqual(["10.0.0.0/24"]);
    expect(blocks("10.0.0.1", "10.0.0.6")).toEqual(["10.0.0.1/32", "10.0.0.2/31", "10.0.0.4/31", "10.0.0.6/32"]);
    expect(blocks("0.0.0.0", "255.255.255.255")).toEqual(["0.0.0.0/0"]);
  });
});

describe("route summary", async () => {
  const { commonBits, parseNetworks, summarize } = await import("@/features/tools/red/summary");
  const { formatIp } = await import("@/lib/math/ipv4");
  const show = (blocks: Array<{ network: number; prefix: number }>) => blocks.map((b) => `${formatIp(b.network)}/${b.prefix}`);
  const parse = (text: string) => {
    const nets = parseNetworks(text);
    if ("error" in nets) throw new Error(JSON.stringify(nets));
    return nets;
  };

  it("parses CIDR, masks and bare IPs, and flags host bits", () => {
    expect(parse("10.1.4.0/24\n10.1.5.0 255.255.255.0; 10.1.6.7")).toEqual([
      { network: 0x0a010400, prefix: 24, hostBits: false },
      { network: 0x0a010500, prefix: 24, hostBits: false },
      { network: 0x0a010607, prefix: 32, hostBits: false },
    ]);
    expect(parse("10.1.4.9/24")[0]).toEqual({ network: 0x0a010400, prefix: 24, hostBits: true });
    expect(parseNetworks("10.1.4.0/24\n10.1.300.0/24")).toEqual({ error: "line", line: 2, text: "10.1.300.0/24" });
    expect(parseNetworks("")).toEqual({ error: "empty" });
  });

  it("summarises four contiguous /24 into an exact /22", () => {
    const result = summarize(parse("172.16.0.0/24, 172.16.1.0/24, 172.16.2.0/24, 172.16.3.0/24"));
    expect(show([result.summary])).toEqual(["172.16.0.0/22"]);
    expect(result.isExact).toBe(true);
    expect(result.gaps).toEqual([]);
    expect(show(result.exact)).toEqual(["172.16.0.0/22"]);
  });

  it("reports what a summary includes that was not in the list", () => {
    const result = summarize(parse("10.1.4.0/24\n10.1.6.0/24"));
    expect(show([result.summary])).toEqual(["10.1.4.0/22"]);
    expect(result.isExact).toBe(false);
    expect(show(result.gaps)).toEqual(["10.1.5.0/24", "10.1.7.0/24"]);
    expect(show(result.exact)).toEqual(["10.1.4.0/24", "10.1.6.0/24"]);
    expect(result.covered).toBe(512);
    expect(result.size).toBe(1024);
  });

  it("handles one network, overlaps and the whole space", () => {
    expect(show([summarize(parse("192.168.1.0/24")).summary])).toEqual(["192.168.1.0/24"]);
    expect(show(summarize(parse("10.0.0.0/8\n10.1.0.0/16")).exact)).toEqual(["10.0.0.0/8"]);
    expect(show([summarize(parse("0.0.0.0/1\n128.0.0.0/1")).summary])).toEqual(["0.0.0.0/0"]);
    expect(commonBits(0x0a010400, 0x0a0107ff)).toBe(22);
    expect(commonBits(5, 5)).toBe(32);
    // A one-address gap at the very end of the summary.
    expect(show(summarize(parse("10.0.0.0/31\n10.0.0.2/32")).gaps)).toEqual(["10.0.0.3/32"]);
    expect(parse(Array.from({ length: 256 }, (_, i) => `10.0.${i}.0/24`).join("\n"))).toHaveLength(256);
    expect(parseNetworks(Array.from({ length: 257 }, () => "10.0.0.0/24").join("\n"))).toEqual({ error: "tooMany" });
  });
});

describe("cheat sheets", async () => {
  const { cheatSheets, cheatSheetBySlug } = await import("@/features/tools/red/cheatsheets");

  it("have unique slugs and commands, each with an explanation", () => {
    expect(new Set(cheatSheets.map((s) => s.slug)).size).toBe(cheatSheets.length);
    expect(cheatSheetBySlug("cisco-ios")?.short).toBe("Cisco IOS");
    for (const sheet of cheatSheets) {
      const codes = sheet.sections.flatMap((section) => section.items.map((item) => item.code));
      expect(new Set(codes).size, sheet.slug).toBe(codes.length);
      for (const section of sheet.sections) {
        expect(section.items.length, section.title).toBeGreaterThan(0);
        for (const item of section.items) {
          expect(item.code.trim(), item.what).not.toBe("");
          expect(item.what, item.code).toMatch(/[.)]$/);
        }
      }
    }
  });

  it("only use private, documentation or well-known public resolver addresses and example domains", () => {
    const allowedPublic = new Set(["8.8.8.8", "1.1.1.1"]);
    for (const sheet of cheatSheets) {
      for (const item of sheet.sections.flatMap((section) => section.items)) {
        for (const ip of item.code.match(/\b\d{1,3}(\.\d{1,3}){3}\b/g) ?? []) {
          const [a, b, c] = ip.split(".").map(Number);
          const ok =
            a === 10 || a === 0 || a === 255 || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168) || (a === 203 && b === 0 && c === 113) || allowedPublic.has(ip) || (a === 1 && b === 1 && c === 1);
          expect(ok, `${sheet.slug}: ${ip} in ${item.code}`).toBe(true);
        }
        for (const domain of item.code.match(/\b[a-z0-9-]+\.(com|es|net|org|local)\b/gi) ?? []) {
          expect(["example.com", "ejemplo.local"], `${sheet.slug}: ${domain}`).toContain(domain);
        }
      }
    }
  });
});

describe("embed snippet", async () => {
  const { embedSnippet } = await import("@/features/tools/red/embedSnippet");
  const { embeddableTools, pageSlug } = await import("@/config/toolPages");

  it("is an iframe plus a visible link back, with everything escaped", () => {
    const code = embedSnippet({ embedUrl: "https://s.example/embed/x", pageUrl: "https://s.example/tools/x", title: 'A "b" <c>', height: 700, caption: "gratis & libre" });
    expect(code).toBe(
      '<iframe src="https://s.example/embed/x" title="A &quot;b&quot; &lt;c&gt; · Syscall Tools" width="100%" height="700" style="border:0;max-width:960px" loading="lazy"></iframe>\n<p><a href="https://s.example/tools/x">A &quot;b&quot; &lt;c&gt;</a> · gratis &amp; libre</p>',
    );
  });

  it("every embeddable tool has its own page with the same slug", () => {
    for (const tool of embeddableTools) expect(pageSlug(tool.section)).toBe(tool.slug);
  });
});

describe("share images", async () => {
  const { toolCard, toolCardEntries } = await import("@/features/tools/red/ogCards");
  const { pageSlug, standalonePages, toolPages } = await import("@/config/toolPages");
  const { cheatSheets } = await import("@/features/tools/red/cheatsheets");
  const { ports } = await import("@/features/tools/red/ports");
  const { mainNumber } = await import("@/features/tools/red/portPages");
  const { parseIp, formatIp } = await import("@/lib/math/ipv4");
  const { subnetFacts } = await import("@/features/tools/red/calculator");
  const { planVlsm } = await import("@/features/tools/red/vlsm");
  const { summarize, parseNetworks } = await import("@/features/tools/red/summary");
  const v6 = await import("@/features/tools/red/ipv6");
  const { cidrRow } = await import("@/features/tools/red/cidr");

  it("exist for every tool page, cheat sheet, port and question topic, with unique keys", async () => {
    const keys = toolCardEntries().map(([key]) => key);
    expect(new Set(keys).size).toBe(keys.length);
    const expected = [
      ...[...toolPages, ...standalonePages].map((page) => `tool-${pageSlug(page.section)}`),
      ...["tool-subnetting", "tool-navaja-suiza", "tool-tabla-cidr", "tool-mi-ip", "tool-chuletas"],
      ...cheatSheets.map((sheet) => `sheet-${sheet.slug}`),
      ...ports.map((port) => `port-${mainNumber(port)}`),
    ];
    const { topics } = await import("@/features/tools/preguntas/questions");
    expected.push("tool-preguntas", ...topics.map((topic) => `preguntas-${topic.slug}`));
    for (const key of expected) expect(toolCard(key), key).toBeDefined();
    expect(toolCard("port-3389")).toEqual({ title: "Puerto 3389: RDP (Escritorio remoto)", example: "TCP/UDP · no lo expongas a Internet" });
    expect(toolCard("port-21")?.title).toBe("Puertos 20 y 21: FTP");
  });

  it("show examples the calculators agree with", () => {
    const sub = subnetFacts({ ip: parseIp("192.168.1.10")!, prefix: 24 });
    expect(toolCard("tool-calculadora-subredes")?.example).toBe(`192.168.1.10/24 → red ${formatIp(sub.network)} · ${sub.hosts} hosts`);
    expect(formatIp(subnetFacts({ ip: parseIp("172.20.77.9")!, prefix: 19 }).network)).toBe("172.20.64.0");
    const plan = planVlsm(parseIp("192.168.10.0")!, 24, [50, 25, 10, 2].map((hosts, i) => ({ name: String(i), hosts })));
    expect(plan.ok && plan.rows.map((r) => `/${r.prefix}`).join(" ")).toBe("/26 /27 /28 /30");
    const nets = parseNetworks("172.16.0.0/24\n172.16.1.0/24\n172.16.2.0/24\n172.16.3.0/24");
    if ("error" in nets) throw new Error();
    const s = summarize(nets).summary;
    expect(`${formatIp(s.network)}/${s.prefix}`).toBe("172.16.0.0/22");
    const a = v6.parseIpv6Address("2001:db8:acad:10::1")!;
    expect(`${v6.compressIpv6(v6.networkOf(a, 64))}/64`).toBe("2001:db8:acad:10::/64");
    expect(cidrRow(26)).toMatchObject({ hosts: 62 });
    expect(formatIp(cidrRow(26).mask)).toBe("255.255.255.192");
    expect([(255).toString(2), (255).toString(16).toUpperCase()]).toEqual(["11111111", "FF"]);
  });
});
