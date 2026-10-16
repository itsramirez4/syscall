import type { Metadata } from "next";
import { FilteredList } from "@/components/content/FilteredList";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/ui/Container";
import { EmptyState } from "@/components/ui/EmptyState";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { categoryIds } from "@/content/categories";
import styles from "@/features/nexora/Nexora.module.css";
import { StoryCard } from "@/features/nexora/StoryCard";
import { getStories } from "@/lib/content/nexora";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { resolveLocale } from "@/lib/i18n/params";
import { buildMetadata, sectionAlternates } from "@/lib/metadata/build";

export async function generateMetadata({ params }: PageProps<"/[locale]/nexora">): Promise<Metadata> {
  const locale = resolveLocale((await params).locale);
  const dict = getDictionary(locale);
  return buildMetadata({
    locale,
    title: dict.nexora.metaTitle,
    description: dict.nexora.metaDescription,
    alternates: sectionAlternates("nexora"),
    ogImageKey: "nexora",
  });
}

export default async function NexoraPage({ params }: PageProps<"/[locale]/nexora">) {
  const locale = resolveLocale((await params).locale);
  const dict = getDictionary(locale);
  const copy = dict.nexora;
  const stories = getStories(locale);
  const presentCategories = categoryIds.filter((id) => stories.some((entry) => entry.story.category === id));

  return (
    <>
      <PageHero
        tone="nexora"
        eyebrow={`Nexora · ${copy.endorsement}`}
        title={copy.hero.title}
        lead={copy.hero.lead}
      />

      <Container>
        <section className={styles.how} aria-labelledby="nexora-how">
          <h2 id="nexora-how" className="visually-hidden">
            {copy.howItWorks.title}
          </h2>
          <ol className={styles.howList}>
            {copy.howItWorks.items.map((item, index) => (
              <li key={item.title} className={`${styles.howItem} reveal`}>
                <span className={styles.howIndex} aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className={styles.howTitle}>{item.title}</h3>
                <p className={styles.howText}>{item.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className={styles.catalog} aria-labelledby="nexora-catalog">
          <SectionHeader id="nexora-catalog" title={copy.catalog.title} />
          {stories.length === 0 ? (
            <EmptyState title={copy.catalog.emptyTitle} text={copy.catalog.emptyText} headingLevel="h3" />
          ) : (
            <FilteredList
              listClassName={styles.grid}
              labels={dict.common.filters}
              groups={[
                {
                  id: "category",
                  label: copy.catalog.categoriesLabel,
                  options: presentCategories.map((id) => ({ value: id, label: dict.categories[id] })),
                },
              ]}
              items={stories.map((entry) => ({
                id: entry.story.id,
                facets: { category: entry.story.category },
                content: <StoryCard entry={entry} dict={dict} />,
              }))}
            />
          )}
        </section>

        <section className={styles.categories} aria-labelledby="nexora-categories">
          <h2 id="nexora-categories" className={styles.categoriesTitle}>
            {copy.catalog.categoriesLabel}
          </h2>
          <ul className={styles.categoryList}>
            {categoryIds.map((id) => {
              const count = stories.filter((entry) => entry.story.category === id).length;
              return (
                <li key={id} className={styles.category} data-empty={count === 0}>
                  <span>{dict.categories[id]}</span>
                  <span className={styles.categoryCount}>{count > 0 ? count : "—"}</span>
                </li>
              );
            })}
          </ul>
        </section>
      </Container>
    </>
  );
}
