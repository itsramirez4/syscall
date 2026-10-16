import Link from "next/link";
import type { ReactNode } from "react";
import styles from "./ButtonLink.module.css";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  /** External links open in a new tab with a screen-reader hint. */
  external?: { srHint: string };
  className?: string;
};

export function ButtonLink({ href, children, variant = "primary", external, className }: ButtonLinkProps) {
  const classes = [styles.button, styles[variant], className].filter(Boolean).join(" ");
  if (external) {
    return (
      <a className={classes} href={href} target="_blank" rel="noopener noreferrer">
        {children}
        <span aria-hidden="true" className={styles.arrow}>
          ↗
        </span>
        <span className="visually-hidden"> {external.srHint}</span>
      </a>
    );
  }
  return (
    <Link className={classes} href={href}>
      {children}
      <span aria-hidden="true" className={styles.arrow}>
        →
      </span>
    </Link>
  );
}
