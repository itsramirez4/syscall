import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/ui/Container";
import { buildPath } from "@/config/routes";
import { MyIp } from "@/features/tools/red/MyIp";
import styles from "@/features/tools/red/NetworkToolkit.module.css";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { resolveSectionLocale } from "@/lib/i18n/params";
import { buildMetadata } from "@/lib/metadata/build";

export async function generateMetadata({ params }: PageProps<"/[locale]/tools/mi-ip">): Promise<Metadata> {
  const locale = resolveSectionLocale((await params).locale, "tools");
  const copy = getDictionary(locale).tools.red.miIp;
  return buildMetadata({
    locale,
    title: copy.metaTitle,
    absoluteTitle: true,
    description: copy.metaDescription,
    alternates: { [locale]: buildPath(locale, "tools", "mi-ip") },
    ogImageKey: "tool-mi-ip",
  });
}

export default async function MyIpPage({ params }: PageProps<"/[locale]/tools/mi-ip">) {
  const locale = resolveSectionLocale((await params).locale, "tools");
  const dict = getDictionary(locale);
  const red = dict.tools.red;
  const copy = red.miIp;

  return (
    <>
      <PageHero
        eyebrow={red.pageEyebrow}
        title={copy.title}
        lead={copy.lead}
        breadcrumbs={{
          label: dict.common.breadcrumb,
          items: [
            { label: dict.nav.home, href: buildPath(locale, "home") },
            { label: dict.nav.tools, href: buildPath(locale, "tools") },
            { label: copy.title },
          ],
        }}
      />
      <Container>
        <div className={styles.page}>
          <noscript>
            <p className={styles.note}>{copy.noScript}</p>
          </noscript>
          <MyIp copy={copy} />

          <section className={styles.prose} aria-labelledby="about-title">
            <h2 id="about-title" className={styles.sectionTitle}>
              {copy.aboutTitle}
            </h2>
            {copy.about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </section>

          <section className={styles.prose} aria-labelledby="local-title">
            <h2 id="local-title" className={styles.sectionTitle}>
              {copy.localTitle}
            </h2>
            <dl className={styles.commands}>
              {copy.local.map((item) => (
                <div key={item.tool}>
                  <dt>{item.tool}</dt>
                  <dd>
                    <code className={styles.command}>{item.command}</code>
                    <p className={styles.help}>{item.note}</p>
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          <section className={styles.prose} aria-labelledby="faq-title">
            <h2 id="faq-title" className={styles.sectionTitle}>
              {red.aboutFaq}
            </h2>
            {copy.faq.map((item) => (
              <div key={item.q} className={styles.faqItem}>
                <h3 className={styles.faqQuestion}>{item.q}</h3>
                <p>{item.a}</p>
              </div>
            ))}
          </section>

          <nav className={styles.more} aria-labelledby="more-title">
            <h2 id="more-title" className={styles.sectionTitle}>
              {red.moreTitle}
            </h2>
            <ul>
              <li>
                <Link href={buildPath(locale, "tools", "calculadora-subredes")}>{red.pages.subredes.title}</Link>
              </li>
              <li>
                <Link href={buildPath(locale, "tools", "calculadora-ipv6")}>{red.pages.ipv6.title}</Link>
              </li>
              <li>
                <Link href={buildPath(locale, "tools", "puertos")}>{red.pages.puertos.title}</Link>
              </li>
              <li>
                <Link href={buildPath(locale, "tools", "navaja-suiza")}>{red.moreAll}</Link>
              </li>
            </ul>
          </nav>
        </div>
      </Container>
    </>
  );
}
