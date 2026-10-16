import type { ReactNode } from "react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import styles from "./PageHero.module.css";

type PageHeroProps = {
  title: string;
  lead?: string;
  eyebrow?: ReactNode;
  breadcrumbs?: { label: string; items: ReadonlyArray<{ label: string; href?: string }> };
  /** Visual tone: "nexora" is more cinematic, "default" is calmer. */
  tone?: "default" | "nexora";
  children?: ReactNode;
};

/** Hero for interior section pages. */
export function PageHero({ title, lead, eyebrow, breadcrumbs, tone = "default", children }: PageHeroProps) {
  return (
    <header className={`${styles.hero} ${styles[tone]}`}>
      <div className={styles.inner}>
        {breadcrumbs ? <Breadcrumbs label={breadcrumbs.label} items={breadcrumbs.items} /> : null}
        {eyebrow ? <p className={styles.eyebrow}>{eyebrow}</p> : null}
        <h1 className={styles.title}>{title}</h1>
        {lead ? <p className={styles.lead}>{lead}</p> : null}
        {children}
      </div>
    </header>
  );
}
