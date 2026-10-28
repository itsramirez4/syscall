import type { Metadata } from "next";
import { FilteredList } from "@/components/content/FilteredList";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/ui/Container";
import { EmptyState } from "@/components/ui/EmptyState";
import { categoryIds } from "@/content/categories";
import { ResourceCard } from "@/features/recursos/ResourceCard";
import styles from "@/features/recursos/Recursos.module.css";
import { getResources } from "@/lib/content/catalog";
import { resourceTypes } from "@/lib/content/schema";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { resolveSectionLocale } from "@/lib/i18n/params";
import { buildMetadata, sectionAlternates } from "@/lib/metadata/build";

export async function generateMetadata({ params }: PageProps<"/[locale]/recursos">): Promise<Metadata> {
  const locale = resolveSectionLocale((await params).locale, "recursos");
  const dict = getDictionary(locale);
  return buildMetadata({
    locale,
    title: dict.recursos.metaTitle,
    description: dict.recursos.metaDescription,
    alternates: sectionAlternates("recursos"),
    ogImageKey: "recursos",
  });
}

export default async function RecursosPage({ params }: PageProps<"/[locale]/recursos">) {
  const locale = resolveSectionLocale((await params).locale, "recursos");
  const dict = getDictionary(locale);
  const copy = dict.recursos;
  const resources = getResources(locale);

  return (
    <>
      <PageHero title={copy.hero.title} lead={copy.hero.lead} />
      <Container>
        <section className={styles.section} aria-label={copy.hero.title}>
          {resources.length === 0 ? (
            <EmptyState title={copy.emptyTitle} text={copy.emptyText} />
          ) : (
            <FilteredList
              listClassName={styles.list}
              labels={dict.common.filters}
              groups={[
                {
                  id: "category",
                  label: copy.categoryLabel,
                  options: categoryIds
                    .filter((id) => resources.some((resource) => resource.category === id))
                    .map((id) => ({ value: id, label: dict.categories[id] })),
                },
                {
                  id: "type",
                  label: copy.typeLabel,
                  options: resourceTypes
                    .filter((type) => resources.some((resource) => resource.type === type))
                    .map((type) => ({ value: type, label: copy.types[type] })),
                },
              ]}
              items={resources.map((resource) => ({
                id: resource.id,
                facets: { category: resource.category, type: resource.type },
                content: <ResourceCard resource={resource} dict={dict} />,
              }))}
            />
          )}
        </section>
      </Container>
    </>
  );
}
