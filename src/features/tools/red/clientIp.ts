import { formatIp, parseIp } from "@/lib/math/ipv4";
import { compressIpv6, isIpv4Mapped, parseIpv6Address } from "./ipv6";

export type ClientIp = { ip: string; version: 4 | 6 };

/**
 * The visitor's public IP as the hosting platform reports it. On Vercel,
 * `x-real-ip` and `x-forwarded-for` are set by the platform itself (a value
 * sent by the client is not trusted), so the first entry is the client.
 * Anything that is not a valid address is ignored. IPv4-mapped IPv6
 * (::ffff:a.b.c.d) is shown as the IPv4 it is.
 */
export function clientIp(header: (name: string) => string | null): ClientIp | null {
  const candidates = [header("x-real-ip"), header("x-forwarded-for")?.split(",")[0] ?? null];
  for (const raw of candidates) {
    const text = raw?.trim();
    if (!text) continue;
    const v4 = parseIp(text);
    if (v4 !== null) return { ip: formatIp(v4), version: 4 };
    const v6 = parseIpv6Address(text);
    if (v6 !== null) {
      if (isIpv4Mapped(v6)) return { ip: formatIp(Number(v6 & BigInt(0xffffffff))), version: 4 };
      return { ip: compressIpv6(v6), version: 6 };
    }
  }
  return null;
}
