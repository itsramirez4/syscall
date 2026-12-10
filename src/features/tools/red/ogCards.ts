import { topics } from "@/features/tools/preguntas/questions";
import { cheatSheets } from "./cheatsheets";
import { mainNumber, portLabelParts } from "./portPages";
import { ports } from "./ports";

/**
 * Share images (Open Graph) for Syscall Tools: one per tool page, cheat
 * sheet and port, each with a small worked example. The examples are fixed
 * strings checked against the calculators in tests/unit/red.test.ts.
 */
export type ToolCard = { title: string; example: string };

const toolCards: Record<string, ToolCard> = {
  "tool-subnetting": { title: "Entrenador de subnetting", example: "172.20.77.9/19 → red 172.20.64.0" },
  "tool-navaja-suiza": { title: "Navaja suiza de red", example: "Subredes · IPv6 · MAC · puertos · conversores" },
  "tool-calculadora-subredes": { title: "Calculadora de subredes IPv4", example: "192.168.1.10/24 → red 192.168.1.0 · 254 hosts" },
  "tool-calculadora-ipv6": { title: "Calculadora IPv6", example: "2001:db8:acad:10::1/64 → red 2001:db8:acad:10::/64" },
  "tool-calculadora-vlsm": { title: "Calculadora VLSM", example: "192.168.10.0/24 · 50, 25, 10 y 2 hosts → /26 /27 /28 /30" },
  "tool-resumen-rutas": { title: "Resumen de rutas", example: "172.16.0.0/24 … 172.16.3.0/24 → 172.16.0.0/22" },
  "tool-fabricante-mac": { title: "Buscar el fabricante de una MAC", example: "B8:27:EB:12:34:56 → Raspberry Pi" },
  "tool-puertos": { title: "Puertos TCP y UDP explicados", example: "22 SSH · 443 HTTPS · 3389 RDP" },
  "tool-conversor-binario": { title: "Conversor binario, decimal y hexadecimal", example: "255 = 11111111 = 0xFF" },
  "tool-tabla-cidr": { title: "Tabla CIDR de /8 a /32", example: "/26 = 255.255.255.192 · 62 hosts" },
  "tool-mi-ip": { title: "¿Cuál es mi IP?", example: "Tu IP pública, IPv4 o IPv6" },
  "tool-preguntas": { title: "Banco de preguntas de redes", example: "Tipo test para CCNA y ASIR · con la respuesta explicada" },
  "tool-chuletas": { title: "Chuletas de comandos", example: "show ip interface brief · ip -brief address · ipconfig /all" },
};

function portTitle(port: (typeof ports)[number]): string {
  const { kind, a, b } = portLabelParts(port);
  const label = kind === "single" ? `Puerto ${a}` : kind === "pair" ? `Puertos ${a} y ${b}` : `Puertos ${a}–${b}`;
  return `${label}: ${port.name}`;
}

/** Every key with an image, and its text. */
export function toolCardEntries(): Array<[string, ToolCard]> {
  return [
    ...Object.entries(toolCards),
    ...cheatSheets.map((sheet): [string, ToolCard] => [
      `sheet-${sheet.slug}`,
      { title: sheet.title, example: sheet.sections.map((section) => section.title).slice(0, 3).join(" · ") },
    ]),
    ...topics.map((topic): [string, ToolCard] => [
      `preguntas-${topic.slug}`,
      { title: `Preguntas de ${topic.title}`, example: `${topic.questions.length} preguntas tipo test con la respuesta explicada` },
    ]),
    ...ports.map((port): [string, ToolCard] => [
      `port-${mainNumber(port)}`,
      { title: portTitle(port), example: `${port.transport}${port.risky ? " · no lo expongas a Internet" : ""}` },
    ]),
  ];
}

export function toolCard(key: string): ToolCard | undefined {
  return toolCardEntries().find(([entryKey]) => entryKey === key)?.[1];
}
