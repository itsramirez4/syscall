import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { buildPath } from "@/config/routes";
import Link from "next/link";
import { Converters, Ipv6Calculator, MacLookup, PortList, SubnetCalculator } from "@/features/tools/red/NetworkToolkit";
import styles from "@/features/tools/red/NetworkToolkit.module.css";
import { pageSlug } from "@/config/toolPages";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { resolveSectionLocale } from "@/lib/i18n/params";
import { buildMetadata } from "@/lib/metadata/build";

const sections = ["subredes", "ipv6", "mac", "puertos", "conversores"] as const;

export async function generateMetadata({ params }: PageProps<"/[locale]/tools/navaja-suiza">): Promise<Metadata> {
  const locale = resolveSectionLocale((await params).locale, "tools");
  const copy = getDictionary(locale).tools.red;
  return buildMetadata({
    locale,
    title: copy.metaTitle,
    absoluteTitle: true,
    description: copy.metaDescription,
    alternates: { [locale]: buildPath(locale, "tools", "navaja-suiza") },
    ogImageKey: "tool-navaja-suiza",
  });
}

export default async function NetworkToolkitPage({ params }: PageProps<"/[locale]/tools/navaja-suiza">) {
  const locale = resolveSectionLocale((await params).locale, "tools");
  const dict = getDictionary(locale);
  const copy = dict.tools.red;
  const tools = {
    subredes: <SubnetCalculator copy={copy} />,
    ipv6: <Ipv6Calculator copy={copy} />,
    mac: <MacLookup copy={copy} />,
    puertos: <PortList copy={copy} />,
    conversores: <Converters copy={copy} />,
  };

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
        <div className={styles.page}>
          <noscript>
            <p className={styles.note}>{copy.noScript}</p>
          </noscript>
          <nav className={styles.jump} aria-label={copy.jump}>
            <span className={styles.muted}>{copy.jump}:</span>
            {sections.map((id) => (
              <a key={id} href={`#${id}`}>
                {copy.sections[id]}
              </a>
            ))}
          </nav>
          {sections.map((id) => (
            <section key={id} id={id} className={styles.section} aria-labelledby={`${id}-title`}>
              <h2 id={`${id}-title`} className={styles.sectionTitle}>
                {copy.sections[id]}
              </h2>
              <p className={styles.sectionLead}>{copy.sectionLeads[id]}</p>
              {tools[id]}
              <Link className={styles.ownPage} href={buildPath(locale, "tools", pageSlug(id))}>
                {copy.ownPage} →
              </Link>
            </section>
          ))}
          <nav className={styles.more} aria-labelledby="more-title">
            <h2 id="more-title" className={styles.sectionTitle}>
              {copy.moreTitle}
            </h2>
            <ul>
              <li>
                <Link href={buildPath(locale, "tools", "calculadora-vlsm")}>{copy.pages.vlsm.title}</Link>
              </li>
              <li>
                <Link href={buildPath(locale, "tools", "resumen-rutas")}>{copy.pages.resumen.title}</Link>
              </li>
              <li>
                <Link href={buildPath(locale, "tools", "tabla-cidr")}>{copy.cidr.title}</Link>
              </li>
              <li>
                <Link href={buildPath(locale, "tools", "mi-ip")}>{copy.miIp.title}</Link>
              </li>
              <li>
                <Link href={buildPath(locale, "tools", "chuletas")}>{copy.chuletas.title}</Link>
              </li>
            </ul>
          </nav>
          <p>
            <ButtonLink href={buildPath(locale, "tools", "subnetting")} variant="secondary">
              {copy.trainerCta}
            </ButtonLink>
          </p>
        </div>
      </Container>
    </>
  );
}
