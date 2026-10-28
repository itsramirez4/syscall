import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/layout/PageHero";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { EmptyState } from "@/components/ui/EmptyState";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { buildPath } from "@/config/routes";
import styles from "@/features/clases/Clases.module.css";
import { countLessons, coursePath, getCourses } from "@/lib/content/clases";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { format } from "@/lib/i18n/format";
import { resolveSectionLocale } from "@/lib/i18n/params";
import { buildMetadata, sectionAlternates } from "@/lib/metadata/build";

export async function generateMetadata({ params }: PageProps<"/[locale]/clases">): Promise<Metadata> {
  const locale = resolveSectionLocale((await params).locale, "clases");
  const dict = getDictionary(locale);
  return buildMetadata({
    locale,
    title: dict.clases.metaTitle,
    description: dict.clases.metaDescription,
    alternates: sectionAlternates("clases"),
    ogImageKey: "clases",
  });
}

export default async function ClasesPage({ params }: PageProps<"/[locale]/clases">) {
  const locale = resolveSectionLocale((await params).locale, "clases");
  const dict = getDictionary(locale);
  const copy = dict.clases;
  const courses = getCourses(locale);

  return (
    <>
      <PageHero title={copy.hero.title} lead={copy.hero.lead} />
      <Container>
        <section className={styles.catalog} aria-labelledby="clases-catalog">
          <SectionHeader id="clases-catalog" title={copy.catalog.title} />
          {courses.length === 0 ? (
            <EmptyState
              title={copy.catalog.emptyTitle}
              text={copy.catalog.emptyText}
              headingLevel="h3"
              action={
                <ButtonLink href={buildPath(locale, "nexora")} variant="secondary">
                  {copy.catalog.emptyCta}
                </ButtonLink>
              }
            />
          ) : (
            <ul className={styles.courseList}>
              {courses.map(({ course, translation }) => (
                <li key={course.id}>
                  <Link href={coursePath(locale, translation.slug)} className={styles.courseCard}>
                    <span className={styles.courseBadges}>
                      <Badge tone="accent">{dict.categories[course.category]}</Badge>
                      {translation.level ? <Badge>{copy.levels[translation.level]}</Badge> : null}
                      {translation.status !== "published" ? (
                        <Badge tone="warning">{dict.common.status[translation.status]}</Badge>
                      ) : null}
                    </span>
                    <h3 className={styles.courseTitle}>{translation.title}</h3>
                    <span className={styles.courseText}>{translation.description}</span>
                    <span className={styles.courseMeta}>
                      {format(copy.catalog.modules, { n: translation.modules.length })} ·{" "}
                      {format(copy.catalog.lessons, { n: countLessons(translation) })}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>
      </Container>
    </>
  );
}
