"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { parsePublicPath, type RouteKey } from "@/config/routes";
import styles from "./MainNav.module.css";

export type NavItem = { key: RouteKey; href: string; label: string };

type MainNavProps = {
  items: readonly NavItem[];
  labels: { primaryNav: string; openMenu: string; closeMenu: string };
  /** Rendered at the end of the menu (language switcher). */
  children?: ReactNode;
};

export function MainNav({ items, labels, children }: MainNavProps) {
  const pathname = usePathname() ?? "/";
  const parsed = parsePublicPath(pathname);
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <nav aria-label={labels.primaryNav} className={styles.nav}>
      <button
        ref={toggleRef}
        type="button"
        className={styles.toggle}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
      >
        <span className={styles.toggleIcon} data-open={open} aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
        <span className="visually-hidden">{open ? labels.closeMenu : labels.openMenu}</span>
      </button>

      <div id={panelId} className={styles.panel} data-open={open}>
        <ul className={styles.list}>
          {items.map((item) => {
            const inSection = parsed.route === item.key;
            const exact = inSection && parsed.rest.length === 0;
            return (
              <li key={item.key}>
                <Link
                  href={item.href}
                  className={styles.link}
                  data-active={inSection}
                  aria-current={exact ? "page" : inSection ? "true" : undefined}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
        {children ? <div className={styles.extra}>{children}</div> : null}
      </div>
    </nav>
  );
}
