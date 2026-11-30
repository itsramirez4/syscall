import type { Metadata } from "next";
import { FilteredList } from "@/components/content/FilteredList";
import { PageHero } from "@/components/layout/PageHero";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { EmptyState } from "@/components/ui/EmptyState";
import { siteConfig } from "@/config/site";
import { categoryIds } from "@/content/categories";
import { ToolCard } from "@/features/tools/ToolCard";
import styles from "@/features/tools/Tools.module.css";
import { getTools } from "@/lib/content/catalog";
import { toolTypes } from "@/lib/content/schema";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { resolveSectionLocale } from "@/lib/i18n/params";
import { buildMetadata, sectionAlternates } from "@/lib/metadata/build";

export async function generateMetadata({ params }: PageProps<"/[locale]/tools">): Promise<Metadata> {
  const locale = resolveSectionLocale((await params).locale, "tools");
  const dict = getDictionary(locale);
  return buildMetadata({
    locale,
    title: dict.tools.metaTitle,
    absoluteTitle: true,
    description: dict.tools.metaDescription,
    alternates: sectionAlternates("tools"),
    ogImageKey: "tools",
  });
}

export default async function ToolsPage({ params }: PageProps<"/[locale]/tools">) {
  const locale = resolveSectionLocale((await params).locale, "tools");
  const dict = getDictionary(locale);
  const copy = dict.tools;
  const tools = getTools(locale);
  const youtube = siteConfig.social.find((profile) => profile.label === "YouTube");

  return (
    <>
      <PageHero eyebrow={copy.hero.eyebrow} title={copy.hero.title} lead={copy.hero.lead} />
      <Container>
        <section className={styles.section} aria-label={copy.hero.title}>
          {tools.length === 0 ? (
            <EmptyState title={copy.emptyTitle} text={copy.emptyText} />
          ) : (
            <FilteredList
              listClassName={styles.list}
              labels={dict.common.filters}
              groups={[
                {
                  id: "type",
                  label: copy.typeLabel,
                  options: toolTypes
                    .filter((type) => tools.some((tool) => tool.type === type))
                    .map((type) => ({ value: type, label: copy.types[type] })),
                },
                {
                  id: "category",
                  label: copy.categoryLabel,
                  options: categoryIds
                    .filter((id) => tools.some((tool) => tool.category === id))
                    .map((id) => ({ value: id, label: dict.categories[id] })),
                },
              ]}
              items={tools.map((tool) => ({
                id: tool.id,
                facets: { type: tool.type, category: tool.category },
                content: <ToolCard tool={tool} dict={dict} />,
              }))}
            />
          )}
        </section>
        {youtube ? (
          <aside className={styles.suggest} aria-labelledby="tools-suggest">
            <h2 id="tools-suggest" className={styles.suggestTitle}>
              {copy.suggestTitle}
            </h2>
            <p className={styles.suggestText}>{copy.suggestText}</p>
            <ButtonLink href={youtube.href} variant="secondary" external={{ srHint: dict.common.externalLink }}>
              {copy.suggestCta}
            </ButtonLink>
          </aside>
        ) : null}
      </Container>
    </>
  );
}
