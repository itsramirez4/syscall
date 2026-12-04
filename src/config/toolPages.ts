/**
 * Each tool of the network Swiss army knife also has a page of its own, so
 * that it can rank for its own search ("calculadora de subredes"…). The
 * Swiss army knife (`/tools/navaja-suiza`) keeps all four together.
 */
export const toolPages = [
  { slug: "calculadora-subredes", section: "subredes" },
  { slug: "calculadora-ipv6", section: "ipv6" },
  { slug: "fabricante-mac", section: "mac" },
  { slug: "puertos", section: "puertos" },
  { slug: "conversor-binario", section: "conversores" },
] as const;

/** Other network pages listed with the Swiss army knife (not sections of it). */
export const extraToolPages = ["tabla-cidr", "mi-ip"] as const;

export type ToolSection = (typeof toolPages)[number]["section"];

export const NAVAJA_TOOL_ID = "navaja-suiza-red";

export function pageSlug(section: ToolSection): string {
  return toolPages.find((page) => page.section === section)!.slug;
}
