import Link from "next/link";
import { Container } from "@/components/ui/Container";
import type { Locale } from "@/config/locales";
import { buildPath, isRouteAvailable } from "@/config/routes";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import styles from "./Home.module.css";

const areas = ["nexora", "clases", "videos", "recursos"] as const;

export function Ecosystem({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const copy = dict.home.ecosystem;
  const available = areas.filter((area) => isRouteAvailable(locale, area));
  // With a single area there is no ecosystem to show.
  if (available.length < 2) return null;

  return (
    <section className={`${styles.section} reveal`} aria-labelledby="home-ecosystem">
      <Container>
        <div className={styles.ecosystem}>
          <div>
            <h2 id="home-ecosystem" className={styles.sectionTitle}>
              {copy.title}
            </h2>
            <p className={styles.sectionText}>{copy.text}</p>
          </div>
          <div className={styles.system}>
            <div className={styles.core} aria-hidden="true">
              SYSCALL
            </div>
            <ul className={styles.orbit}>
              {available.map((area) => (
                <li key={area}>
                  <Link href={buildPath(locale, area)} className={styles.orbitNode}>
                    <span className={styles.orbitName}>{dict.nav[area]}</span>
                    <span className={styles.orbitText}>{copy.items[area]}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
