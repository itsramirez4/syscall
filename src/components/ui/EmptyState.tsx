import type { ReactNode } from "react";
import styles from "./EmptyState.module.css";

type EmptyStateProps = {
  title: string;
  text: string;
  action?: ReactNode;
  headingLevel?: "h2" | "h3";
};

/** Honest placeholder for catalogs without published content. */
export function EmptyState({ title, text, action, headingLevel: Heading = "h2" }: EmptyStateProps) {
  return (
    <div className={styles.empty}>
      <div className={styles.glyph} aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <Heading className={styles.title}>{title}</Heading>
      <p className={styles.text}>{text}</p>
      {action ? <div className={styles.action}>{action}</div> : null}
    </div>
  );
}
