/**
 * Global site data. The final domain (syscall.es or syscall.com) is not
 * decided yet. The base URL comes from NEXT_PUBLIC_SITE_URL; if it is not
 * set, Vercel's production address (VERCEL_PROJECT_PRODUCTION_URL, set by
 * Vercel at build time) is used, so canonicals and the sitemap never point
 * to localhost in production. Set NEXT_PUBLIC_SITE_URL when there is a domain.
 */
export const siteConfig = {
  name: "Syscall",
  url: resolveSiteUrl(process.env),
  /** Google Search Console verification token (public by design: it is in every page). */
  googleSiteVerification: "sVVbkvy5BhS04SUItl8sFRz8Prl14_Q0k_NZ6giYEyY",
  /**
   * Official social profiles. Leave empty until real URLs exist:
   * the footer only renders the ones defined here.
   */
  social: [
    { label: "YouTube", href: "https://www.youtube.com/@syscall.sc4" },
    { label: "Instagram", href: "https://www.instagram.com/_syscall_/" },
    { label: "TikTok", href: "https://www.tiktok.com/@.syscall" },
  ] as ReadonlyArray<{ label: string; href: string }>,
} as const;

export function absoluteUrl(path: string): string {
  return `${siteConfig.url}${path === "/" ? "" : path}` || siteConfig.url;
}

export function resolveSiteUrl(env: Record<string, string | undefined>): string {
  const vercel = env.VERCEL_PROJECT_PRODUCTION_URL;
  const url = env.NEXT_PUBLIC_SITE_URL || (vercel ? `https://${vercel}` : "http://localhost:3000");
  return url.replace(/\/$/, "");
}
