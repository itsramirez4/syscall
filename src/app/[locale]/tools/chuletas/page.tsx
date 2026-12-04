import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/ui/Container";
import { buildPath } from "@/config/routes";
import { commandCount, sheetPath } from "@/features/tools/red/CheatSheetPage";
import { cheatSheets } from "@/features/tools/red/cheatsheets";
import styles from "@/features/tools/red/NetworkToolkit.module.css";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { format } from "@/lib/i18n/format";
import { resolveSectionLocale } from "@/lib/i18n/params";
import { buildMetadata } from "@/lib/metadata/build";

export async function generateMetadata({ params }: PageProps<"/[locale]/tools/chuletas">): Promise<Metadata> {
  const locale = resolveSectionLocale((await params).locale, "tools");
  const copy = getDictionary(locale).tools.red.chuletas;
  return buildMetadata({
    locale,
    title: copy.metaTitle,
    absoluteTitle: true,
    description: copy.metaDescription,
    alternates: { [locale]: buildPath(locale, "tools", "chuletas") },
    ogImageKey: "tool-chuletas",
  });
}

export default async function CheatSheetsPage({ params }: PageProps<"/[locale]/tools/chuletas">) {
  const locale = resolveSectionLocale((await params).locale, "tools");
  const dict = getDictionary(locale);
  const red = dict.tools.red;
  const copy = red.chuletas;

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
        <ul className={styles.sheetCards}>
          {cheatSheets.map((sheet) => (
            <li key={sheet.slug} className={styles.section}>
              <h2 className={styles.sectionTitle}>
                <Link href={sheetPath(locale, sheet)}>{sheet.title}</Link>
              </h2>
              <p className={styles.help}>{sheet.lead}</p>
              <p className={styles.note}>
                {format(copy.count, { n: commandCount(sheet) })} · {sheet.sections.map((section) => section.title).join(" · ")}
              </p>
            </li>
          ))}
        </ul>
      </Container>
    </>
  );
}
