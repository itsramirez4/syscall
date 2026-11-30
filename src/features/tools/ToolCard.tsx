import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import type { LocalizedTool } from "@/lib/content/catalog";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import styles from "./Tools.module.css";

type ToolCardProps = {
  tool: LocalizedTool;
  dict: Dictionary;
};

const availabilityTone = { disponible: "accent", beta: "warning", proximamente: "neutral" } as const;

/**
 * One tool in the Syscall Tools catalog. Only usable tools link to their page;
 * upcoming ones are drawn with a dashed border and no link.
 */
export function ToolCard({ tool, dict }: ToolCardProps) {
  const copy = dict.tools;
  const upcoming = tool.availability === "proximamente";

  return (
    <article className={`${styles.card} ${upcoming ? styles.upcoming : ""}`}>
      <div className={styles.head}>
        <span className={styles.glyph} aria-hidden="true">
          {tool.glyph}
        </span>
        <Badge tone={availabilityTone[tool.availability]}>{copy.availability[tool.availability]}</Badge>
      </div>
      <h2 className={styles.title}>
        {tool.url && !upcoming ? (
          <Link href={tool.url} className={styles.link}>
            {tool.localTitle}
          </Link>
        ) : (
          tool.localTitle
        )}
      </h2>
      <p className={styles.text}>{tool.localDescription}</p>
      <div className={styles.badges}>
        <Badge>{copy.types[tool.type]}</Badge>
        <Badge>{dict.categories[tool.category]}</Badge>
        <Badge>{copy.audiences[tool.audience]}</Badge>
        {tool.status !== "published" ? <Badge tone="warning">{dict.common.status[tool.status]}</Badge> : null}
      </div>
      {tool.url && !upcoming ? (
        <span className={styles.cta} aria-hidden="true">
          {copy.open} →
        </span>
      ) : null}
    </article>
  );
}
