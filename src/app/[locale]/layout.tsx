import type { Metadata, Viewport } from "next";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { siteConfig } from "@/config/site";
import { getAlternateTable } from "@/lib/content/alternates";
import { isPreviewEnabled } from "@/lib/content/visibility";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { localeStaticParams, resolveLocale } from "@/lib/i18n/params";
import { fontVariables } from "@/styles/fonts";
import "@/styles/globals.css";

export function generateStaticParams() {
  return localeStaticParams();
}

export async function generateMetadata({ params }: LayoutProps<"/[locale]">): Promise<Metadata> {
  const locale = resolveLocale((await params).locale);
  const dict = getDictionary(locale);
  return {
    metadataBase: new URL(siteConfig.url),
    title: { default: dict.meta.siteTitle, template: `%s · ${siteConfig.name}` },
    description: dict.meta.siteDescription,
    applicationName: siteConfig.name,
    icons: { icon: [{ url: "/favicon.svg", type: "image/svg+xml" }] },
    // Google Search Console ownership (also verified by public/google*.html). Keep it.
    verification: { google: siteConfig.googleSiteVerification },
    // Preview builds expose drafts: keep them out of search engines entirely.
    robots: isPreviewEnabled() ? { index: false, follow: false } : undefined,
  };
}

export const viewport: Viewport = {
  themeColor: "#080b12",
  colorScheme: "dark",
};

export default async function LocaleLayout({ children, params }: LayoutProps<"/[locale]">) {
  const locale = resolveLocale((await params).locale);
  const dict = getDictionary(locale);

  return (
    <html lang={locale} className={fontVariables}>
      <body>
        <a className="skip-link" href="#contenido" data-print="hide">
          {dict.common.skipToContent}
        </a>
        <SiteHeader locale={locale} dict={dict} alternates={getAlternateTable()} />
        <main id="contenido" tabIndex={-1}>
          {children}
        </main>
        <SiteFooter locale={locale} dict={dict} />
      </body>
    </html>
  );
}
