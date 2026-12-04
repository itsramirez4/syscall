import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/ui/Container";
import { buildPath } from "@/config/routes";
import { absoluteUrl } from "@/config/site";
import { cidrRows } from "@/features/tools/red/cidr";
import styles from "@/features/tools/red/NetworkToolkit.module.css";
import { PrintButton } from "@/features/tools/red/PrintButton";
import { TrackView } from "@/features/tools/red/usage";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { format } from "@/lib/i18n/format";
import { resolveSectionLocale } from "@/lib/i18n/params";
import { formatIp } from "@/lib/math/ipv4";
import { buildMetadata } from "@/lib/metadata/build";

export async function generateMetadata({ params }: PageProps<"/[locale]/tools/tabla-cidr">): Promise<Metadata> {
  const locale = resolveSectionLocale((await params).locale, "tools");
  const copy = getDictionary(locale).tools.red.cidr;
  return buildMetadata({
    locale,
    title: copy.metaTitle,
    absoluteTitle: true,
    description: copy.metaDescription,
    alternates: { [locale]: buildPath(locale, "tools", "tabla-cidr") },
    ogImageKey: "tool-tabla-cidr",
  });
}

export default async function CidrTablePage({ params }: PageProps<"/[locale]/tools/tabla-cidr">) {
  const locale = resolveSectionLocale((await params).locale, "tools");
  const dict = getDictionary(locale);
  const red = dict.tools.red;
  const copy = red.cidr;
  const number = (n: number) => n.toLocaleString("es-ES");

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
          <TrackView item="cidr" />
          <div className={styles.printBar} data-print="hide">
            <PrintButton label={copy.print} />
            <p className={styles.help}>{copy.printHint}</p>
          </div>

          <div className={styles.cidrWrap} tabIndex={0} role="region" aria-label={copy.caption}>
            <table className={`${styles.table} ${styles.cidr}`}>
              <caption className="visually-hidden">{copy.caption}</caption>
              <thead>
                <tr>
                  <th scope="col">{copy.cols.prefix}</th>
                  <th scope="col">{copy.cols.mask}</th>
                  <th scope="col">{copy.cols.wildcard}</th>
                  <th scope="col">{copy.cols.step}</th>
                  <th scope="col">{copy.cols.addresses}</th>
                  <th scope="col">{copy.cols.hosts}</th>
                </tr>
              </thead>
              <tbody>
                {cidrRows().map((row) => (
                  <tr key={row.prefix} className={row.prefix % 8 === 0 ? styles.octetEdge : undefined}>
                    <th scope="row">/{row.prefix}</th>
                    <td>{formatIp(row.mask)}</td>
                    <td>{formatIp(row.wildcard)}</td>
                    <td>{format(copy.stepValue, { n: row.step, octet: row.octet })}</td>
                    <td>{number(row.addresses)}</td>
                    <td>{row.prefix === 32 ? copy.hosts32 : row.prefix === 31 ? copy.hosts31 : number(row.hosts)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={styles.help} data-print="only">
            {format(copy.printedFrom, { url: absoluteUrl(buildPath(locale, "tools", "tabla-cidr")) })}
          </p>

          <section className={styles.prose} aria-labelledby="about-title" data-print="hide">
            <h2 id="about-title" className={styles.sectionTitle}>
              {copy.aboutTitle}
            </h2>
            {copy.about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </section>

          <nav className={styles.more} aria-labelledby="more-title" data-print="hide">
            <h2 id="more-title" className={styles.sectionTitle}>
              {red.moreTitle}
            </h2>
            <ul>
              <li>
                <Link href={buildPath(locale, "tools", "calculadora-subredes")}>{copy.moreCalc}</Link>
              </li>
              <li>
                <Link href={buildPath(locale, "tools", "calculadora-vlsm")}>{red.pages.vlsm.title}</Link>
              </li>
              <li>
                <Link href={buildPath(locale, "tools", "subnetting")}>{copy.moreTrainer}</Link>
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
