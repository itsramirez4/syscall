/**
 * Each tool of the network Swiss army knife also has a page of its own, so
 * that it can rank for its own search ("calculadora de subredes"…). The
 * Swiss army knife (`/tools/navaja-suiza`) keeps them together.
 */
export const toolPages = [
  { slug: "calculadora-subredes", section: "subredes" },
  { slug: "calculadora-ipv6", section: "ipv6" },
  { slug: "fabricante-mac", section: "mac" },
  { slug: "puertos", section: "puertos" },
  { slug: "conversor-binario", section: "conversores" },
] as const;

/** Network tools that only have their own page (they are not sections of the Swiss army knife). */
export const standalonePages = [
  { slug: "calculadora-vlsm", section: "vlsm" },
  { slug: "resumen-rutas", section: "resumen" },
] as const;

/** Other network pages listed with the Swiss army knife. */
export const extraToolPages = ["calculadora-vlsm", "resumen-rutas", "tabla-cidr", "mi-ip", "chuletas"] as const;

export type ToolSection = (typeof toolPages)[number]["section"];
export type StandaloneSection = (typeof standalonePages)[number]["section"];
export type PageSection = ToolSection | StandaloneSection;

export const NAVAJA_TOOL_ID = "navaja-suiza-red";

export function pageSlug(section: PageSection): string {
  return [...toolPages, ...standalonePages].find((page) => page.section === section)!.slug;
}

export function isNavajaSection(section: PageSection): section is ToolSection {
  return toolPages.some((page) => page.section === section);
}

/**
 * Tools other websites can embed in an iframe (/embed/<slug>), with the
 * iframe height suggested in the copy-paste code. Only /embed/* may be framed.
 */
export const embeddableTools = [
  { slug: "calculadora-subredes", section: "subredes", height: 900 },
  { slug: "calculadora-ipv6", section: "ipv6", height: 960 },
  { slug: "calculadora-vlsm", section: "vlsm", height: 820 },
  { slug: "resumen-rutas", section: "resumen", height: 900 },
  { slug: "fabricante-mac", section: "mac", height: 720 },
  { slug: "conversor-binario", section: "conversores", height: 680 },
] as const satisfies ReadonlyArray<{ slug: string; section: PageSection; height: number }>;

export type EmbeddableTool = (typeof embeddableTools)[number];

export function embeddableBySection(section: PageSection): EmbeddableTool | undefined {
  return embeddableTools.find((tool) => tool.section === section);
}
