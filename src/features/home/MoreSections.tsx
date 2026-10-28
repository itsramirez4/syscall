import Link from "next/link";
import { Container } from "@/components/ui/Container";
import type { Locale } from "@/config/locales";
import { buildPath, isRouteAvailable } from "@/config/routes";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { format } from "@/lib/i18n/format";
import styles from "./Home.module.css";

type MoreSectionsProps = {
  locale: Locale;
  dict: Dictionary;
  videoCount: number;
  resourceCount: number;
};

export function MoreSections({ locale, dict, videoCount, resourceCount }: MoreSectionsProps) {
  const copy = dict.home.more;
  const cards = [
    { route: "videos" as const, title: copy.videosTitle, text: copy.videosText, count: videoCount, glyph: "▶" },
    { route: "recursos" as const, title: copy.recursosTitle, text: copy.recursosText, count: resourceCount, glyph: "{ }" },
  ].filter((card) => isRouteAvailable(locale, card.route));
  if (cards.length === 0) return null;

  return (
    <section className={`${styles.section} reveal`} aria-labelledby="home-more">
      <Container>
        <h2 id="home-more" className={styles.sectionTitle}>
          {copy.title}
        </h2>
        <ul className={styles.moreGrid}>
          {cards.map((card) => (
            <li key={card.route}>
              <Link href={buildPath(locale, card.route)} className={styles.moreCard}>
                <span className={styles.moreGlyph} aria-hidden="true">
                  {card.glyph}
                </span>
                <span className={styles.moreTitle}>{card.title}</span>
                <span className={styles.moreText}>{card.text}</span>
                <span className={styles.moreMeta}>
                  {card.count > 0 ? format(copy.count, { n: card.count }) : copy.none}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
