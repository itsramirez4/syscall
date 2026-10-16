import Link from "next/link";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import type { Locale } from "@/config/locales";
import { buildPath } from "@/config/routes";
import { storyPath, type StoryEntry } from "@/lib/content/nexora";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import styles from "./Home.module.css";

type NexoraShowcaseProps = {
  locale: Locale;
  dict: Dictionary;
  firstStory?: StoryEntry;
};

export function NexoraShowcase({ locale, dict, firstStory }: NexoraShowcaseProps) {
  const copy = dict.home.nexora;
  return (
    <section className={`${styles.section} reveal`} aria-labelledby="home-nexora">
      <Container width="wide">
        <div className={styles.nexora}>
          <div className={styles.nexoraBackdrop} aria-hidden="true">
            <span className={styles.nexoraMark}>N</span>
          </div>
          <div className={styles.nexoraCopy}>
            <p className={styles.eyebrow}>{copy.eyebrow}</p>
            <h2 id="home-nexora" className={styles.nexoraTitle}>
              {copy.title}
            </h2>
            <p className={styles.sectionText}>{copy.text}</p>

            {firstStory ? (
              <Link href={storyPath(locale, firstStory.translation)} className={styles.featured}>
                <span className={styles.featuredLabel}>{copy.firstStory}</span>
                <span className={styles.featuredTitle}>{firstStory.translation.title}</span>
                {firstStory.translation.subtitle ? (
                  <span className={styles.featuredText}>{firstStory.translation.subtitle}</span>
                ) : null}
              </Link>
            ) : (
              <p className={styles.upcoming}>{copy.upcoming}</p>
            )}

            <div className={styles.actions}>
              <ButtonLink href={buildPath(locale, "nexora")}>{copy.cta}</ButtonLink>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
