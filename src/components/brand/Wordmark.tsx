import styles from "./Wordmark.module.css";

/**
 * PROVISIONAL text wordmark. The official Syscall logo (8-bit sloth) is not in
 * the repository yet: when it is added to /public/brand, replace this
 * component's markup with it. Do not redraw the identity here.
 */
export function Wordmark({ size = "md" }: { size?: "md" | "lg" }) {
  return (
    <span className={`${styles.wordmark} ${styles[size]}`}>
      <span className={styles.prompt} aria-hidden="true">
        &gt;
      </span>
      SYSCALL
      <span className={styles.cursor} aria-hidden="true" />
    </span>
  );
}
