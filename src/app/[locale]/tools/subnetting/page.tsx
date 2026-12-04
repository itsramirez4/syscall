import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { buildPath } from "@/config/routes";
import { SubnettingTrainer } from "@/features/tools/subnetting/SubnettingTrainer";
import styles from "@/features/tools/subnetting/SubnettingTrainer.module.css";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { resolveSectionLocale } from "@/lib/i18n/params";
import { buildMetadata } from "@/lib/metadata/build";

export async function generateMetadata({ params }: PageProps<"/[locale]/tools/subnetting">): Promise<Metadata> {
  const locale = resolveSectionLocale((await params).locale, "tools");
  const copy = getDictionary(locale).tools.subnetting;
  return buildMetadata({
    locale,
    title: copy.metaTitle,
    absoluteTitle: true,
    description: copy.metaDescription,
    alternates: { [locale]: buildPath(locale, "tools", "subnetting") },
    ogImageKey: "tool-subnetting",
  });
}

export default async function SubnettingPage({ params }: PageProps<"/[locale]/tools/subnetting">) {
  const locale = resolveSectionLocale((await params).locale, "tools");
  const dict = getDictionary(locale);
  const copy = dict.tools.subnetting;

  return (
    <>
      <PageHero
        eyebrow={copy.hero.eyebrow}
        title={copy.hero.title}
        lead={copy.hero.lead}
        breadcrumbs={{
          label: dict.common.breadcrumb,
          items: [
            { label: dict.nav.home, href: buildPath(locale, "home") },
            { label: dict.nav.tools, href: buildPath(locale, "tools") },
            { label: copy.hero.title },
          ],
        }}
      />
      <Container>
        <SubnettingTrainer copy={copy} />
        <p className={styles.back}>
          <ButtonLink href={buildPath(locale, "tools")} variant="secondary">
            {copy.back}
          </ButtonLink>
        </p>
      </Container>
    </>
  );
}
