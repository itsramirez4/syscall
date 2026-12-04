import type { Locale } from "@/config/locales";
import { buildPath } from "@/config/routes";
import { ports, type Port } from "./ports";

/**
 * Each port of the list has a page of its own (/tools/puertos/3389) so it can
 * rank for "puerto 3389". A range (20–21, 137–139…) has one page, at its main
 * number; the other numbers of the range redirect to it.
 */

export function mainNumber(port: Port): number {
  return port.main ?? port.port;
}

/** Every number of a port's range, in order. */
export function numbersOf(port: Port): number[] {
  const last = port.to ?? port.port;
  return Array.from({ length: last - port.port + 1 }, (_, i) => port.port + i);
}

/** The port whose range covers `number`, if it is in the list. */
export function portByNumber(number: number): Port | undefined {
  return ports.find((port) => numbersOf(port).includes(number));
}

export function portPagePath(locale: Locale, port: Port): string {
  return buildPath(locale, "tools", "puertos", String(mainNumber(port)));
}

/** "3389", "20 y 21", "137–139" pieces for titles: [kind, first, last]. */
export function portLabelParts(port: Port): { kind: "single" | "pair" | "range"; a: number; b: number } {
  if (port.to === undefined) return { kind: "single", a: port.port, b: port.port };
  return { kind: port.to - port.port === 1 ? "pair" : "range", a: port.port, b: port.to };
}

/** Up to `limit` other ports sharing a category, those sharing the first category first. */
export function relatedPorts(port: Port, limit = 6): Port[] {
  const score = (other: Port) => (other.tags.includes(port.tags[0]) ? 2 : 0) + (other.tags.some((t) => port.tags.includes(t)) ? 1 : 0);
  return ports
    .filter((other) => other.id !== port.id && score(other) > 0)
    .map((other, index) => ({ other, index, s: score(other) }))
    .sort((x, y) => y.s - x.s || x.index - y.index)
    .slice(0, limit)
    .map(({ other }) => other);
}

export const EXAMPLE_HOST = "192.168.1.10";

export type Command = { tool: "linux" | "windows" | "nmap"; transport: "TCP" | "UDP"; command: string };

/**
 * Commands to see whether a port is open: listening on this machine (ss /
 * PowerShell) and reachable from another one (nc / Test-NetConnection / nmap).
 * Exact-port filters on purpose: `netstat | findstr :22` would also match :2222.
 * UDP has no connection to test, so from outside only nmap -sU applies.
 */
export function checkCommands(port: Port, number = mainNumber(port)): { local: Command[]; remote: Command[] } {
  const tcp = port.transport !== "UDP";
  const udp = port.transport !== "TCP";
  const local: Command[] = [];
  const remote: Command[] = [];
  if (tcp) {
    local.push(
      { tool: "linux", transport: "TCP", command: `ss -tlnp 'sport = :${number}'` },
      { tool: "windows", transport: "TCP", command: `Get-NetTCPConnection -LocalPort ${number} -State Listen` },
    );
    remote.push(
      { tool: "linux", transport: "TCP", command: `nc -zv ${EXAMPLE_HOST} ${number}` },
      { tool: "windows", transport: "TCP", command: `Test-NetConnection ${EXAMPLE_HOST} -Port ${number}` },
      { tool: "nmap", transport: "TCP", command: `nmap -p ${number} ${EXAMPLE_HOST}` },
    );
  }
  if (udp) {
    local.push(
      { tool: "linux", transport: "UDP", command: `ss -ulnp 'sport = :${number}'` },
      { tool: "windows", transport: "UDP", command: `Get-NetUDPEndpoint -LocalPort ${number}` },
    );
    remote.push({ tool: "nmap", transport: "UDP", command: `sudo nmap -sU -p ${number} ${EXAMPLE_HOST}` });
  }
  return { local, remote };
}
