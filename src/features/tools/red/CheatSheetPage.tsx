import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/ui/Container";
import type { Locale } from "@/config/locales";
import { buildPath } from "@/config/routes";
import { absoluteUrl } from "@/config/site";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { format } from "@/lib/i18n/format";
import { buildMetadata } from "@/lib/metadata/build";
import { cheatSheets, type CheatSheet } from "./cheatsheets";
import styles from "./NetworkToolkit.module.css";
import { PrintButton } from "./PrintButton";
import { TrackView } from "./usage";

export function sheetPath(locale: Locale, sheet: CheatSheet): string {
  return buildPath(locale, "tools", "chuletas", sheet.slug);
}

export function commandCount(sheet: CheatSheet): number {
  return sheet.sections.reduce((sum, section) => sum + section.items.length, 0);
}

export function cheatSheetMetadata(locale: Locale, sheet: CheatSheet): Metadata {
  return buildMetadata({
    locale,
    title: sheet.metaTitle,
    absoluteTitle: true,
    description: sheet.metaDescription,
    alternates: { [locale]: sheetPath(locale, sheet) },
    ogImageKey: `sheet-${sheet.slug}`,
  });
}

/** A printable cheat sheet: sections of commands, each with what it does. */
export function CheatSheetPage({ locale, sheet }: { locale: Locale; sheet: CheatSheet }) {
  const dict = getDictionary(locale);
  const red = dict.tools.red;
  const copy = red.chuletas;

  return (
    <>
      <PageHero
        eyebrow={red.pageEyebrow}
        title={sheet.title}
        lead={sheet.lead}
        breadcrumbs={{
          label: dict.common.breadcrumb,
          items: [
            { label: dict.nav.home, href: buildPath(locale, "home") },
            { label: dict.nav.tools, href: buildPath(locale, "tools") },
            { label: copy.breadcrumb, href: buildPath(locale, "tools", "chuletas") },
            { label: sheet.short },
          ],
        }}
      />
      <Container>
        <div className={styles.page}>
          <TrackView item="chuletas" />
          <div className={styles.printBar} data-print="hide">
            <PrintButton label={red.cidr.print} />
            <p className={styles.help}>{red.cidr.printHint}</p>
          </div>

          <div className={styles.sheet}>
            {sheet.sections.map((section, index) => (
              <section key={section.title} className={styles.sheetSection} aria-labelledby={`sheet-${index}`}>
                <h2 id={`sheet-${index}`} className={styles.sheetTitle}>
                  {section.title}
                </h2>
                {section.note ? <p className={styles.sheetNote}>{section.note}</p> : null}
                <dl className={styles.sheetItems}>
                  {section.items.map((item) => (
                    <div key={item.code}>
                      <dt>
                        <pre className={styles.sheetCode}>
                          <code>{item.code}</code>
                        </pre>
                      </dt>
                      <dd>{item.what}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            ))}
          </div>
          <p className={styles.help} data-print="only">
            {format(copy.printedFrom, { url: absoluteUrl(sheetPath(locale, sheet)) })}
          </p>

          <nav className={styles.more} aria-labelledby="more-title" data-print="hide">
            <h2 id="more-title" className={styles.sectionTitle}>
              {copy.others}
            </h2>
            <ul>
              {cheatSheets
                .filter((other) => other.slug !== sheet.slug)
                .map((other) => (
                  <li key={other.slug}>
                    <Link href={sheetPath(locale, other)}>{other.title}</Link>
                  </li>
                ))}
              <li>
                <Link href={buildPath(locale, "tools", "tabla-cidr")}>{red.cidr.title}</Link>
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
