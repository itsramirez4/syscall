import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/layout/PageHero";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { buildPath } from "@/config/routes";
import { displayOptions } from "@/features/tools/preguntas/bank";
import styles from "@/features/tools/preguntas/QuestionBank.module.css";
import { topicBySlug, topics } from "@/features/tools/preguntas/questions";
import red from "@/features/tools/red/NetworkToolkit.module.css";
import { TrackView } from "@/features/tools/red/usage";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { format } from "@/lib/i18n/format";
import { resolveSectionLocale } from "@/lib/i18n/params";
import { buildMetadata } from "@/lib/metadata/build";

type Props = PageProps<"/[locale]/tools/preguntas/[tema]">;

export const dynamicParams = false;

/** Same list for every locale (an empty list for one locale drops the route; see ARCHITECTURE.md). */
export function generateStaticParams() {
  return topics.map((topic) => ({ tema: topic.slug }));
}

async function load(props: Props) {
  const { locale: rawLocale, tema } = await props.params;
  const locale = resolveSectionLocale(rawLocale, "tools");
  const topic = topicBySlug(tema);
  if (!topic) notFound();
  return { locale, topic };
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { locale, topic } = await load(props);
  const copy = getDictionary(locale).tools.preguntas.topicPage;
  return buildMetadata({
    locale,
    title: format(copy.metaTitle, { topic: topic.title }),
    absoluteTitle: true,
    description: format(copy.metaDescription, { n: topic.questions.length, topic: topic.title, lead: topic.lead }),
    alternates: { [locale]: buildPath(locale, "tools", "preguntas", topic.slug) },
    ogImageKey: `preguntas-${topic.slug}`,
  });
}

/** Every question of a topic with its answer, readable without JavaScript and indexable. */
export default async function TopicPage(props: Props) {
  const { locale, topic } = await load(props);
  const dict = getDictionary(locale);
  const bank = dict.tools.preguntas;
  const copy = bank.topicPage;

  return (
    <>
      <PageHero
        eyebrow={bank.eyebrow}
        title={format(copy.title, { topic: topic.title })}
        lead={topic.lead}
        breadcrumbs={{
          label: dict.common.breadcrumb,
          items: [
            { label: dict.nav.home, href: buildPath(locale, "home") },
            { label: dict.nav.tools, href: buildPath(locale, "tools") },
            { label: copy.breadcrumb, href: buildPath(locale, "tools", "preguntas") },
            { label: topic.short },
          ],
        }}
      />
      <Container>
        <div className={red.page}>
          <TrackView item="preguntas" />
          <p>
            <ButtonLink href={`${buildPath(locale, "tools", "preguntas")}?tema=${topic.slug}`}>{copy.practice} →</ButtonLink>
          </p>
          <ol className={styles.staticList}>
            {topic.questions.map((question) => (
              <li key={question.id} id={question.id}>
                <h2 className={styles.staticQuestion}>{question.q}</h2>
                <ol className={styles.staticOptions}>
                  {displayOptions(question).options.map((option) => (
                    <li key={option}>{option}</li>
                  ))}
                </ol>
                <details className={styles.staticAnswer}>
                  <summary>{copy.show}</summary>
                  <p className={styles.staticRight}>{format(copy.answer, { answer: question.options[0] })}</p>
                  <p className={styles.explanation}>{question.explanation}</p>
                </details>
              </li>
            ))}
          </ol>
          <nav className={red.more} aria-labelledby="others-title">
            <h2 id="others-title" className={red.sectionTitle}>
              {copy.others}
            </h2>
            <ul>
              {topics
                .filter((other) => other.slug !== topic.slug)
                .map((other) => (
                  <li key={other.slug}>
                    <Link href={buildPath(locale, "tools", "preguntas", other.slug)}>{other.title}</Link>
                  </li>
                ))}
            </ul>
          </nav>
        </div>
      </Container>
    </>
  );
}
