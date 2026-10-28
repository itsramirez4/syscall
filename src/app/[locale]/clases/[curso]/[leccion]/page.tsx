import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ContentBlockView } from "@/components/content/ContentBlocks";
import { PreviewBanner } from "@/components/content/PreviewBanner";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import { buildPath, isRouteAvailable } from "@/config/routes";
import styles from "@/features/clases/Clases.module.css";
import { getAlternateTable } from "@/lib/content/alternates";
import { coursePath, flattenLessons, getCourses, getLesson } from "@/lib/content/clases";
import { isPublic } from "@/lib/content/visibility";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { format } from "@/lib/i18n/format";
import { resolveLocale, resolveSectionLocale } from "@/lib/i18n/params";
import { buildMetadata } from "@/lib/metadata/build";

type Props = PageProps<"/[locale]/clases/[curso]/[leccion]">;

export function generateStaticParams({ params }: { params: { locale: string; curso: string } }) {
  const locale = resolveLocale(params.locale);
  if (!isRouteAvailable(locale, "clases")) return [];
  const entry = getCourses(locale).find((item) => item.translation.slug === params.curso);
  return entry ? flattenLessons(entry.translation).map((item) => ({ leccion: item.lesson.slug })) : [];
}

async function loadEntry(props: Props) {
  const { locale: rawLocale, curso, leccion } = await props.params;
  const locale = resolveSectionLocale(rawLocale, "clases");
  const entry = getLesson(locale, curso, leccion);
  if (!entry) notFound();
  return entry;
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const entry = await loadEntry(props);
  const path = coursePath(entry.locale, entry.translation.slug, entry.lesson.slug);
  const alternates = getAlternateTable().find((item) => item[entry.locale] === path) ?? { [entry.locale]: path };
  return buildMetadata({
    locale: entry.locale,
    title: `${entry.lesson.title} — ${entry.translation.title}`,
    description: entry.lesson.summary,
    alternates,
    ogImageKey: "clases",
    type: "article",
    noindex: !isPublic(entry.translation.status),
  });
}

export default async function LessonPage(props: Props) {
  const entry = await loadEntry(props);
  const { course, locale, translation, lesson } = entry;
  const dict = getDictionary(locale);
  const copy = dict.clases;
  const lessons = flattenLessons(translation);

  return (
    <Container>
      <div className={styles.lessonLayout}>
        <aside className={styles.lessonSidebar}>
          <nav aria-label={copy.lesson.courseIndex}>
            <p className={styles.sidebarTitle}>
              <Link href={coursePath(locale, translation.slug)}>{translation.title}</Link>
            </p>
            <ol className={styles.sidebarList}>
              {lessons.map((item) => (
                <li key={item.lesson.slug}>
                  <Link
                    href={coursePath(locale, translation.slug, item.lesson.slug)}
                    aria-current={item.lesson.slug === lesson.slug ? "page" : undefined}
                    className={styles.sidebarLink}
                  >
                    {item.lesson.title}
                  </Link>
                </li>
              ))}
            </ol>
          </nav>
        </aside>

        <article className={styles.lesson}>
          <Breadcrumbs
            label={dict.common.breadcrumb}
            items={[
              { label: dict.nav.clases, href: buildPath(locale, "clases") },
              { label: translation.title, href: coursePath(locale, translation.slug) },
              { label: lesson.title },
            ]}
          />
          <PreviewBanner status={translation.status} dict={dict} />
          <header className={styles.lessonHeader}>
            <p className={styles.moduleLabel}>
              {format(copy.lesson.lessonOf, { n: entry.index + 1, total: entry.total })} ·{" "}
              {translation.modules[entry.moduleIndex].title}
            </p>
            <h1 className={styles.lessonHeading}>{lesson.title}</h1>
            <p className={styles.lessonLead}>{lesson.summary}</p>
          </header>

          <div className={styles.lessonBody}>
            {lesson.blocks.map((block, index) => (
              <ContentBlockView
                key={index}
                locale={locale}
                block={block}
                calloutLabels={dict.nexora.callouts}
                sources={course.sources}
              />
            ))}
          </div>

          <nav aria-label={copy.lesson.lessonNav} className={styles.pager}>
            {entry.previous ? (
              <Link href={coursePath(locale, translation.slug, entry.previous.slug)} className={styles.pagerLink} rel="prev">
                <span className={styles.pagerLabel}>← {copy.lesson.previous}</span>
                <span>{entry.previous.title}</span>
              </Link>
            ) : (
              <span />
            )}
            {entry.next ? (
              <Link
                href={coursePath(locale, translation.slug, entry.next.slug)}
                className={`${styles.pagerLink} ${styles.pagerNext}`}
                rel="next"
              >
                <span className={styles.pagerLabel}>{copy.lesson.next} →</span>
                <span>{entry.next.title}</span>
              </Link>
            ) : null}
          </nav>
        </article>
      </div>
    </Container>
  );
}
