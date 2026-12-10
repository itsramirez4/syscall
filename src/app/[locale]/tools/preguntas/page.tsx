import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/ui/Container";
import { buildPath } from "@/config/routes";
import { QuestionBank } from "@/features/tools/preguntas/QuestionBank";
import styles from "@/features/tools/preguntas/QuestionBank.module.css";
import { topics } from "@/features/tools/preguntas/questions";
import red from "@/features/tools/red/NetworkToolkit.module.css";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { format } from "@/lib/i18n/format";
import { resolveSectionLocale } from "@/lib/i18n/params";
import { buildMetadata } from "@/lib/metadata/build";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/tools/preguntas">): Promise<Metadata> {
  const locale = resolveSectionLocale((await params).locale, "tools");
  const copy = getDictionary(locale).tools.preguntas;
  return buildMetadata({
    locale,
    title: copy.metaTitle,
    absoluteTitle: true,
    description: copy.metaDescription,
    alternates: { [locale]: buildPath(locale, "tools", "preguntas") },
    ogImageKey: "tool-preguntas",
  });
}

export default async function QuestionBankPage({
  params,
}: PageProps<"/[locale]/tools/preguntas">) {
  const locale = resolveSectionLocale((await params).locale, "tools");
  const dict = getDictionary(locale);
  const copy = dict.tools.preguntas;

  return (
    <>
      <PageHero
        eyebrow={copy.eyebrow}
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
        <div className={red.page}>
          <noscript>
            <p className={red.note}>{copy.noScript}</p>
          </noscript>
          <QuestionBank copy={copy} />
          <section aria-labelledby="topics-title" className={red.section}>
            <h2 id="topics-title" className={red.sectionTitle}>
              {copy.topicsTitle}
            </h2>
            <ul className={styles.topics}>
              {topics.map((topic) => (
                <li key={topic.slug}>
                  <Link
                    href={buildPath(locale, "tools", "preguntas", topic.slug)}
                  >
                    <span className={styles.topicName}>{topic.title}</span>
                    <span className={styles.topicMeta}>
                      {format(copy.topicCount, { n: topic.questions.length })} ·{" "}
                      {topic.lead}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </Container>
    </>
  );
}
