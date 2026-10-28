import type { ReactNode } from "react";
import styles from "./Interactive.module.css";

/**
 * Pieces shared by the interactive story blocks. Every block follows the same
 * progressive-enhancement pattern (see ARCHITECTURE.md): a static version on
 * the server and without JavaScript, and controls once React has hydrated
 * (useHydrated).
 */

export { styles as interactive };

/** Explains what is missing without JavaScript. Rendered only before hydration. */
export function NoScriptNotice({ hydrated, text }: { hydrated: boolean; text: string }) {
  if (hydrated) return null;
  return (
    <noscript>
      <p className={styles.noScript}>{text}</p>
    </noscript>
  );
}

export function Intro({ text }: { text?: string }) {
  return text ? <p className={styles.intro}>{text}</p> : null;
}

export type Choice = { key: string; label: ReactNode; pressed?: boolean; onClick: () => void };

/** A labelled row of pill buttons: examples, inputs or settings the reader can load. */
export function Choices({ label, items }: { label: string; items: readonly Choice[] }) {
  return (
    <div className={styles.choices} role="group" aria-label={label}>
      <span className={styles.choicesLabel} aria-hidden="true">
        {label}
      </span>
      {items.map((item) => (
        <button
          key={item.key}
          type="button"
          className={styles.choice}
          aria-pressed={item.pressed}
          onClick={item.onClick}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}
