import { ButtonLink } from "@/components/ui/ButtonLink";
import type { Locale } from "@/config/locales";
import { buildPath, isRouteAvailable } from "@/config/routes";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { HeroVisual } from "./HeroVisual";
import styles from "./Home.module.css";

export function HomeHero({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const hero = dict.home.hero;
  return (
    <section className={styles.hero} aria-labelledby="home-title">
      <div className={styles.heroInner}>
        <div className={styles.heroCopy}>
          <p className={styles.brandLine}>SYSCALL</p>
          <p className={styles.eyebrow}>{hero.eyebrow}</p>
          <h1 id="home-title" className={styles.heroTitle}>
            {hero.title}
          </h1>
          <p className={styles.heroLead}>{hero.lead}</p>
          <div className={styles.actions}>
            <ButtonLink href={buildPath(locale, "nexora")}>{hero.ctaNexora}</ButtonLink>
            {isRouteAvailable(locale, "clases") ? (
              <ButtonLink href={buildPath(locale, "clases")} variant="secondary">
                {hero.ctaClases}
              </ButtonLink>
            ) : null}
          </div>
        </div>
        <HeroVisual hero={hero} />
      </div>
    </section>
  );
}
