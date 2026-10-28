/**
 * Global site data. The final domain (syscall.es or syscall.com) is not
 * decided yet, so the base URL always comes from NEXT_PUBLIC_SITE_URL.
 */
export const siteConfig = {
  name: "Syscall",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, ""),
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
