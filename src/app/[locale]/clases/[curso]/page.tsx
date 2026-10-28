import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PreviewBanner } from "@/components/content/PreviewBanner";
import { SourcesList } from "@/components/content/SourcesList";
import { PageHero } from "@/components/layout/PageHero";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { buildPath, isRouteAvailable } from "@/config/routes";
import styles from "@/features/clases/Clases.module.css";
import { coursePath, flattenLessons, getCourseBySlug, getCourseLocales, getCourses } from "@/lib/content/clases";
import { isPreviewEnabled, isPublic } from "@/lib/content/visibility";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { format } from "@/lib/i18n/format";
import { resolveLocale, resolveSectionLocale } from "@/lib/i18n/params";
import { buildMetadata } from "@/lib/metadata/build";

type Props = PageProps<"/[locale]/clases/[curso]">;

export function generateStaticParams({ params }: { params: { locale: string } }) {
  const locale = resolveLocale(params.locale);
  if (!isRouteAvailable(locale, "clases")) return [];
  return getCourses(locale).map((entry) => ({ curso: entry.translation.slug }));
}

async function loadEntry(props: Props) {
  const { locale: rawLocale, curso } = await props.params;
  const locale = resolveSectionLocale(rawLocale, "clases");
  const entry = getCourseBySlug(locale, curso);
  if (!entry) notFound();
  return entry;
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { course, locale, translation } = await loadEntry(props);
  return buildMetadata({
    locale,
    title: translation.title,
    description: translation.description,
    alternates: Object.fromEntries(
      getCourseLocales(course).map((item) => [item, coursePath(item, course.translations[item]!.slug)]),
    ),
    ogImageKey: "clases",
    noindex: !isPublic(translation.status),
  });
}

export default async function CoursePage(props: Props) {
  const { course, locale, translation } = await loadEntry(props);
  const dict = getDictionary(locale);
  const copy = dict.clases;
  const [firstLesson] = flattenLessons(translation);

  return (
    <>
      <PageHero
        title={translation.title}
        lead={translation.description}
        breadcrumbs={{
          label: dict.common.breadcrumb,
          items: [
            { label: dict.nav.home, href: buildPath(locale, "home") },
            { label: dict.nav.clases, href: buildPath(locale, "clases") },
            { label: translation.title },
          ],
        }}
      >
        <div className={styles.heroMeta}>
          <Badge tone="accent">{dict.categories[course.category]}</Badge>
          {translation.level ? <Badge>{copy.levels[translation.level]}</Badge> : null}
        </div>
        {firstLesson ? (
          <ButtonLink href={coursePath(locale, translation.slug, firstLesson.lesson.slug)}>
            {copy.course.start}
          </ButtonLink>
        ) : null}
      </PageHero>

      <Container>
        <div className={styles.page}>
          <PreviewBanner status={translation.status} dict={dict} note={translation.editorialNote} />

          <section aria-labelledby="course-contents" className={styles.contents}>
            <h2 id="course-contents" className={styles.contentsTitle}>
              {copy.course.contents}
            </h2>
            <ol className={styles.modules}>
              {translation.modules.map((module, moduleIndex) => (
                <li key={module.id} className={styles.module}>
                  <p className={styles.moduleLabel}>{format(copy.course.module, { n: moduleIndex + 1 })}</p>
                  <h3 className={styles.moduleTitle}>{module.title}</h3>
                  <ol className={styles.lessons}>
                    {module.lessons.map((lesson) => (
                      <li key={lesson.slug}>
                        <Link href={coursePath(locale, translation.slug, lesson.slug)} className={styles.lessonLink}>
                          <span className={styles.lessonTitle}>{lesson.title}</span>
                          <span className={styles.lessonSummary}>{lesson.summary}</span>
                        </Link>
                      </li>
                    ))}
                  </ol>
                </li>
              ))}
            </ol>
          </section>

          {course.sources.length > 0 ? (
            <SourcesList
              locale={locale}
              title={copy.course.materials}
              emptyText=""
              externalHint={dict.common.externalLink}
              sources={course.sources}
              editorialNotes={{ show: isPreviewEnabled(), label: dict.common.editorialNote }}
            />
          ) : null}

          <ButtonLink href={buildPath(locale, "clases")} variant="ghost">
            {copy.course.backToCatalog}
          </ButtonLink>
        </div>
      </Container>
    </>
  );
}
