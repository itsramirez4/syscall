import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { categoryGlyphs } from "@/content/categories";
import { localeLabels } from "@/config/locales";
import { getStoryLocales, storyMinutes, storyPath, type StoryEntry } from "@/lib/content/nexora";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { format } from "@/lib/i18n/format";
import styles from "./Nexora.module.css";

/** `compact`: a horizontal row for narrow columns, such as the related stories at the end of a story. */
export function StoryCard({ entry, dict, compact = false }: { entry: StoryEntry; dict: Dictionary; compact?: boolean }) {
  const { story, locale, translation } = entry;
  return (
    <Link href={storyPath(locale, translation)} className={compact ? `${styles.card} ${styles.cardCompact}` : styles.card}>
      <span className={styles.cardVisual} aria-hidden="true">
        {story.cover ? (
          <Image
            src={story.cover.src}
            alt=""
            width={story.cover.width}
            height={story.cover.height}
            sizes={compact ? "7rem" : "(min-width: 72rem) 24rem, (min-width: 48rem) 50vw, 100vw"}
            className={styles.cardImage}
          />
        ) : (
          <span className={styles.cardGlyph}>{categoryGlyphs[story.category]}</span>
        )}
      </span>
      <span className={styles.cardBody}>
        <span className={styles.cardBadges}>
          <Badge tone="accent">{dict.categories[story.category]}</Badge>
          {translation.status !== "published" ? (
            <Badge tone="warning">{dict.common.status[translation.status]}</Badge>
          ) : null}
        </span>
        <h3 className={styles.cardTitle}>{translation.title}</h3>
        <span className={styles.cardText}>{translation.description}</span>
        <span className={styles.cardMeta}>
          <span>{format(dict.common.minutes, { n: storyMinutes(translation) })}</span>
          <span>
            {getStoryLocales(story)
              .map((item) => localeLabels[item].short)
              .join(" · ")}
          </span>
        </span>
      </span>
    </Link>
  );
}
