import type { ReactNode } from "react";
import styles from "./StatusPage.module.css";

type StatusPageProps = {
  code: string;
  title: string;
  text: string;
  children?: ReactNode;
};

/** Shared layout for 404 and error pages. */
export function StatusPage({ code, title, text, children }: StatusPageProps) {
  return (
    <section className={styles.page} aria-labelledby="status-title">
      <p className={styles.code} aria-hidden="true">
        {code}
      </p>
      <h1 id="status-title" className={styles.title}>
        {title}
      </h1>
      <p className={styles.text}>{text}</p>
      {children ? <div className={styles.actions}>{children}</div> : null}
    </section>
  );
}
