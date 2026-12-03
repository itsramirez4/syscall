import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/ui/Container";
import { StatsDashboard } from "@/features/tools/stats/StatsDashboard";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { resolveSectionLocale } from "@/lib/i18n/params";

/** Private: not in the menu, the sitemap or search engines (robots.ts also disallows it). */
export async function generateMetadata({ params }: PageProps<"/[locale]/tools/estadisticas">): Promise<Metadata> {
  const locale = resolveSectionLocale((await params).locale, "tools");
  const copy = getDictionary(locale).tools.statsPanel;
  return { title: copy.title, robots: { index: false, follow: false } };
}

export default async function StatsPage({ params }: PageProps<"/[locale]/tools/estadisticas">) {
  const locale = resolveSectionLocale((await params).locale, "tools");
  const dict = getDictionary(locale);
  const copy = dict.tools.statsPanel;
  return (
    <>
      <PageHero eyebrow="Syscall Tools" title={copy.title} lead={copy.lead} />
      <Container>
        <StatsDashboard copy={copy} subnetting={dict.tools.subnetting} locale={locale === "es" ? "es-ES" : "en-GB"} />
      </Container>
    </>
  );
}
