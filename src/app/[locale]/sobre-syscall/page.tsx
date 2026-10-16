import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/ui/Container";
import styles from "@/features/about/About.module.css";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { resolveLocale } from "@/lib/i18n/params";
import { buildMetadata, sectionAlternates } from "@/lib/metadata/build";

export async function generateMetadata({ params }: PageProps<"/[locale]/sobre-syscall">): Promise<Metadata> {
  const locale = resolveLocale((await params).locale);
  const dict = getDictionary(locale);
  return buildMetadata({
    locale,
    title: dict.about.metaTitle,
    description: dict.about.metaDescription,
    alternates: sectionAlternates("sobre"),
    ogImageKey: "sobre",
  });
}

export default async function AboutPage({ params }: PageProps<"/[locale]/sobre-syscall">) {
  const locale = resolveLocale((await params).locale);
  const dict = getDictionary(locale);
  const copy = dict.about;

  return (
    <>
      <PageHero title={copy.title} lead={copy.lead} />
      <Container width="prose">
        <div className={styles.sections}>
          {copy.sections.map((section) => (
            <section key={section.title} className={styles.section}>
              <h2 className={styles.title}>{section.title}</h2>
              <p className={styles.text}>{section.text}</p>
            </section>
          ))}
        </div>
      </Container>
    </>
  );
}
