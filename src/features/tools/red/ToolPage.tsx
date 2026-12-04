import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/ui/Container";
import { buildPath } from "@/config/routes";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { resolveSectionLocale } from "@/lib/i18n/params";
import { buildMetadata } from "@/lib/metadata/build";
import { Converters, Ipv6Calculator, MacLookup, PortList, SubnetCalculator } from "./NetworkToolkit";
import styles from "./NetworkToolkit.module.css";
import { absoluteUrl } from "@/config/site";
import { embeddableBySection, isNavajaSection, pageSlug, standalonePages, toolPages, type PageSection } from "@/config/toolPages";
import { EmbedCode } from "./EmbedCode";
import { embedSnippet } from "./embedSnippet";
import { RouteSummary, VlsmCalculator } from "./PlannerTools";

export function toolPageMetadata(localeParam: string, section: PageSection): Metadata {
  const locale = resolveSectionLocale(localeParam, "tools");
  const page = getDictionary(locale).tools.red.pages[section];
  return buildMetadata({
    locale,
    title: page.metaTitle,
    absoluteTitle: true,
    description: page.metaDescription,
    alternates: { [locale]: buildPath(locale, "tools", pageSlug(section)) },
    ogImageKey: `tool-${pageSlug(section)}`,
  });
}

/** A network tool on its own page, with an explanation and FAQ for search engines. */
export function ToolPage({ localeParam, section }: { localeParam: string; section: PageSection }) {
  const locale = resolveSectionLocale(localeParam, "tools");
  const dict = getDictionary(locale);
  const copy = dict.tools.red;
  const page = copy.pages[section];
  const tool = {
    subredes: <SubnetCalculator copy={copy} page="propia" />,
    ipv6: <Ipv6Calculator copy={copy} page="propia" />,
    mac: <MacLookup copy={copy} page="propia" />,
    puertos: <PortList copy={copy} page="propia" />,
    conversores: <Converters copy={copy} page="propia" />,
    vlsm: <VlsmCalculator copy={copy} page="propia" />,
    resumen: <RouteSummary copy={copy} page="propia" />,
  }[section];
  const inNavaja = isNavajaSection(section);
  const embeddable = embeddableBySection(section);

  return (
    <>
      <PageHero
        eyebrow={copy.pageEyebrow}
        title={page.title}
        lead={page.lead}
        breadcrumbs={{
          label: dict.common.breadcrumb,
          items: [
            { label: dict.nav.home, href: buildPath(locale, "home") },
            { label: dict.nav.tools, href: buildPath(locale, "tools") },
            ...(inNavaja ? [{ label: copy.hero.title, href: buildPath(locale, "tools", "navaja-suiza") }] : []),
            { label: page.title },
          ],
        }}
      />
      <Container>
        <div className={styles.page}>
          <noscript>
            <p className={styles.note}>{copy.noScript}</p>
          </noscript>
          <section className={styles.section} aria-labelledby="tool-title">
            <h2 id="tool-title" className="visually-hidden">
              {page.title}
            </h2>
            {tool}
          </section>

          <section className={styles.prose} aria-labelledby="about-title">
            <h2 id="about-title" className={styles.sectionTitle}>
              {page.aboutTitle}
            </h2>
            {page.about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </section>

          <section className={styles.prose} aria-labelledby="faq-title">
            <h2 id="faq-title" className={styles.sectionTitle}>
              {copy.aboutFaq}
            </h2>
            {page.faq.map((item) => (
              <div key={item.q} className={styles.faqItem}>
                <h3 className={styles.faqQuestion}>{item.q}</h3>
                <p>{item.a}</p>
              </div>
            ))}
          </section>

          {embeddable ? (
            <section className={styles.prose} aria-labelledby="embed-title">
              <h2 id="embed-title" className={styles.sectionTitle}>
                {copy.embed.title}
              </h2>
              <p>{copy.embed.lead}</p>
              <EmbedCode
                code={embedSnippet({
                  embedUrl: absoluteUrl(`/embed/${embeddable.slug}`),
                  pageUrl: absoluteUrl(buildPath(locale, "tools", embeddable.slug)),
                  title: page.title,
                  height: embeddable.height,
                  caption: copy.embed.caption,
                })}
                label={copy.embed.label}
                copyLabel={copy.embed.copy}
                copiedLabel={copy.embed.copied}
              />
              <p>
                <a href={`/embed/${embeddable.slug}`} target="_blank" rel="noopener">
                  {copy.embed.preview} ↗
                </a>
              </p>
            </section>
          ) : null}

          <nav className={styles.more} aria-labelledby="more-title">
            <h2 id="more-title" className={styles.sectionTitle}>
              {copy.moreTitle}
            </h2>
            <ul>
              {[...toolPages, ...standalonePages]
                .filter((other) => other.section !== section)
                .map((other) => (
                  <li key={other.slug}>
                    <Link href={buildPath(locale, "tools", other.slug)}>{copy.pages[other.section].title}</Link>
                  </li>
                ))}
              <li>
                <Link href={buildPath(locale, "tools", "tabla-cidr")}>{copy.cidr.title}</Link>
              </li>
              <li>
                <Link href={buildPath(locale, "tools", "mi-ip")}>{copy.miIp.title}</Link>
              </li>
              <li>
                <Link href={buildPath(locale, "tools", "chuletas")}>{copy.chuletas.title}</Link>
              </li>
              <li>
                <Link href={buildPath(locale, "tools", "navaja-suiza")}>{copy.moreAll}</Link>
              </li>
              <li>
                <Link href={buildPath(locale, "tools", "subnetting")}>{copy.moreTrainer}</Link>
              </li>
            </ul>
          </nav>
        </div>
      </Container>
    </>
  );
}
