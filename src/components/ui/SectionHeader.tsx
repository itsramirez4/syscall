import type { ReactNode } from "react";
import styles from "./SectionHeader.module.css";

type SectionHeaderProps = {
  title: ReactNode;
  eyebrow?: ReactNode;
  lead?: ReactNode;
  as?: "h1" | "h2";
  id?: string;
  align?: "start" | "center";
};

export function SectionHeader({
  title,
  eyebrow,
  lead,
  as: Heading = "h2",
  id,
  align = "start",
}: SectionHeaderProps) {
  return (
    <header className={`${styles.header} ${styles[align]}`}>
      {eyebrow ? <p className={styles.eyebrow}>{eyebrow}</p> : null}
      <Heading id={id} className={Heading === "h1" ? styles.titleLarge : styles.title}>
        {title}
      </Heading>
      {lead ? <p className={styles.lead}>{lead}</p> : null}
    </header>
  );
}
