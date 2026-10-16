import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import type { Locale } from "@/config/locales";
import { buildPath } from "@/config/routes";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import styles from "./Home.module.css";

type ClasesShowcaseProps = {
  locale: Locale;
  dict: Dictionary;
  courseCount: number;
};

export function ClasesShowcase({ locale, dict, courseCount }: ClasesShowcaseProps) {
  const copy = dict.home.clases;
  return (
    <section className={`${styles.section} reveal`} aria-labelledby="home-clases">
      <Container>
        <div className={styles.clases}>
          <div>
            <p className={styles.eyebrow}>{copy.eyebrow}</p>
            <h2 id="home-clases" className={styles.sectionTitle}>
              {copy.title}
            </h2>
            <p className={styles.sectionText}>{copy.text}</p>
          </div>

          <ol className={styles.steps}>
            {copy.steps.map((step, index) => (
              <li key={step} className={styles.step}>
                <span className={styles.stepIndex} aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>

          <div className={styles.clasesStatus}>
            {courseCount > 0 ? (
              <ButtonLink href={buildPath(locale, "clases")}>{copy.cta}</ButtonLink>
            ) : (
              <>
                <h3 className={styles.statusTitle}>{copy.emptyTitle}</h3>
                <p className={styles.statusText}>{copy.emptyText}</p>
                <ButtonLink href={buildPath(locale, "nexora")} variant="secondary">
                  {copy.emptyCta}
                </ButtonLink>
              </>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
