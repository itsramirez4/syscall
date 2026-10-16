"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { localeLabels, locales, type Locale } from "@/config/locales";
import type { AlternateEntry } from "@/lib/content/alternates";
import { getSwitchTarget } from "@/lib/i18n/switch";
import styles from "./LanguageSwitcher.module.css";

type LanguageSwitcherProps = {
  locale: Locale;
  label: string;
  alternates: readonly AlternateEntry[];
};

export function LanguageSwitcher({ locale, label, alternates }: LanguageSwitcherProps) {
  const pathname = usePathname() ?? "/";

  return (
    <nav aria-label={label} className={styles.switcher}>
      <ul className={styles.list}>
        {locales.map((target) => (
          <li key={target}>
            {target === locale ? (
              <span className={styles.current} aria-current="true" lang={target}>
                <abbr title={localeLabels[target].native}>{localeLabels[target].short}</abbr>
              </span>
            ) : (
              <Link
                className={styles.link}
                href={getSwitchTarget(pathname, target, alternates)}
                hrefLang={target}
                lang={target}
              >
                <abbr title={localeLabels[target].native}>{localeLabels[target].short}</abbr>
                <span className="visually-hidden"> — {localeLabels[target].native}</span>
              </Link>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}
