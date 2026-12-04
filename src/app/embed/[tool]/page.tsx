import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { buildPath } from "@/config/routes";
import { absoluteUrl } from "@/config/site";
import { embeddableTools } from "@/config/toolPages";
import { Converters, Ipv6Calculator, MacLookup, SubnetCalculator } from "@/features/tools/red/NetworkToolkit";
import styles from "@/features/tools/red/NetworkToolkit.module.css";
import { RouteSummary, VlsmCalculator } from "@/features/tools/red/PlannerTools";
import { getDictionary } from "@/lib/i18n/dictionaries";

type Props = PageProps<"/embed/[tool]">;

export const dynamicParams = false;

export function generateStaticParams() {
  return embeddableTools.map((tool) => ({ tool: tool.slug }));
}

function load(slug: string) {
  const tool = embeddableTools.find((item) => item.slug === slug);
  if (!tool) notFound();
  return tool;
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const tool = load((await props.params).tool);
  const page = getDictionary("es").tools.red.pages[tool.section];
  return { title: `${page.title} · Syscall Tools`, alternates: { canonical: buildPath("es", "tools", tool.slug) } };
}

/** One tool, alone, for an iframe in another website. Uses are counted as "insertada". */
export default async function EmbedPage(props: Props) {
  const tool = load((await props.params).tool);
  const copy = getDictionary("es").tools.red;
  const page = copy.pages[tool.section];
  const element = {
    subredes: <SubnetCalculator copy={copy} page="insertada" />,
    ipv6: <Ipv6Calculator copy={copy} page="insertada" />,
    vlsm: <VlsmCalculator copy={copy} page="insertada" embedded />,
    resumen: <RouteSummary copy={copy} page="insertada" />,
    mac: <MacLookup copy={copy} page="insertada" />,
    conversores: <Converters copy={copy} page="insertada" />,
  }[tool.section];

  return (
    <div className={styles.embed}>
      <h1 className={styles.embedTitle}>{page.title}</h1>
      {element}
      <p className={styles.embedCredit}>
        <a href={absoluteUrl(buildPath("es", "tools", tool.slug))} target="_blank" rel="noopener">
          {copy.embed.credit}
        </a>
      </p>
    </div>
  );
}
