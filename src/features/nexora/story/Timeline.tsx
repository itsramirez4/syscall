import { SourceRefs } from "@/components/content/ContentBlocks";
import type { Locale } from "@/config/locales";
import type { Source, TimelineBlock } from "@/lib/content/schema";
import styles from "./Timeline.module.css";

/** Vertical timeline; each milestone reveals as it enters the viewport (CSS only). */
type TimelineProps = { locale: Locale; block: TimelineBlock; sources: readonly Source[] };

export function Timeline({ locale, block, sources }: TimelineProps) {
  return (
    <div className={styles.wrapper}>
      {block.title ? <p className={styles.title}>{block.title}</p> : null}
      <ol className={styles.timeline}>
        {block.items.map((item) => (
          <li key={item.id} className={`${styles.item} reveal`}>
            <span className={styles.marker} aria-hidden="true" />
            <p className={styles.date}>{item.date}</p>
            <h3 className={styles.itemTitle}>{item.title}</h3>
            <p className={styles.text}>{item.text}</p>
            {item.sourceIds ? <SourceRefs locale={locale} ids={item.sourceIds} sources={sources} /> : null}
          </li>
        ))}
      </ol>
    </div>
  );
}
