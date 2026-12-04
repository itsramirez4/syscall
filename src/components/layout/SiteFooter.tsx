import Link from "next/link";
import { Wordmark } from "@/components/brand/Wordmark";
import { localeLabels, locales, type Locale } from "@/config/locales";
import { navigationFor } from "@/config/navigation";
import { buildPath } from "@/config/routes";
import { siteConfig } from "@/config/site";
import { feedPath } from "@/lib/content/feed";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { format } from "@/lib/i18n/format";
import styles from "./SiteFooter.module.css";

type SiteFooterProps = { locale: Locale; dict: Dictionary };

export function SiteFooter({ locale, dict }: SiteFooterProps) {
  return (
    <footer className={styles.footer} data-print="hide">
      <div className={styles.inner}>
        <div className={styles.brand}>
          <Link href={buildPath(locale, "home")} className={styles.brandLink}>
            <Wordmark />
            <span className="visually-hidden"> — {dict.nav.home}</span>
          </Link>
          <p className={styles.tagline}>{dict.footer.tagline}</p>
          <p className={styles.note}>{dict.footer.nexoraNote}</p>
          <p className={styles.note}>
            <a href={feedPath(locale)} type="application/atom+xml">
              {dict.footer.feed}
            </a>
          </p>
        </div>

        <nav aria-labelledby="footer-sections" className={styles.column}>
          <h2 id="footer-sections" className={styles.heading}>
            {dict.footer.sections}
          </h2>
          <ul className={styles.list}>
            {navigationFor(locale).map((key) => (
              <li key={key}>
                <Link href={buildPath(locale, key)}>{dict.nav[key]}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.column}>
          <h2 className={styles.heading}>{dict.footer.languages}</h2>
          <ul className={styles.list}>
            {locales.map((item) => (
              <li key={item}>
                <Link
                  href={buildPath(item, "home")}
                  hrefLang={item}
                  lang={item}
                  aria-current={item === locale ? "true" : undefined}
                >
                  {localeLabels[item].native}
                </Link>
              </li>
            ))}
          </ul>
          {siteConfig.social.length > 0 ? (
            <ul className={styles.list}>
              {siteConfig.social.map((profile) => (
                <li key={profile.href}>
                  <a href={profile.href} rel="noopener noreferrer me" target="_blank">
                    {profile.label}
                    <span className="visually-hidden"> {dict.common.externalLink}</span>
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </div>
      <div className={styles.bottom}>
        <p>{format(dict.footer.rights, { year: new Date().getFullYear() })}</p>
      </div>
    </footer>
  );
}
