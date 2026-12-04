import Link from "next/link";
import { Wordmark } from "@/components/brand/Wordmark";
import { LanguageSwitcher } from "@/components/navigation/LanguageSwitcher";
import { MainNav } from "@/components/navigation/MainNav";
import type { Locale } from "@/config/locales";
import { navigationFor } from "@/config/navigation";
import { buildPath } from "@/config/routes";
import type { AlternateEntry } from "@/lib/content/alternates";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import styles from "./SiteHeader.module.css";

type SiteHeaderProps = {
  locale: Locale;
  dict: Dictionary;
  alternates: readonly AlternateEntry[];
};

export function SiteHeader({ locale, dict, alternates }: SiteHeaderProps) {
  const items = navigationFor(locale).map((key) => ({
    key,
    href: buildPath(locale, key),
    label: dict.nav[key],
  }));

  return (
    <header className={styles.header} data-print="hide">
      <div className={styles.inner}>
        <Link href={buildPath(locale, "home")} className={styles.brand}>
          <Wordmark />
          <span className="visually-hidden"> — {dict.nav.home}</span>
        </Link>
        {/* Client component: pass only the strings it uses, not the whole dictionary block. */}
        <MainNav
          items={items}
          labels={{
            primaryNav: dict.common.primaryNav,
            openMenu: dict.common.openMenu,
            closeMenu: dict.common.closeMenu,
          }}
        >
          <LanguageSwitcher locale={locale} label={dict.common.changeLanguage} alternates={alternates} />
        </MainNav>
      </div>
    </header>
  );
}
