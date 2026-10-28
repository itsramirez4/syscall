import { buildNexoraFeed } from "@/lib/content/feed";
import { getStories } from "@/lib/content/nexora";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { localeStaticParams, resolveLocale } from "@/lib/i18n/params";

// Built once per locale. Like the sitemap, it never lists drafts, even in preview builds.
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return localeStaticParams();
}

export async function GET(_request: Request, context: RouteContext<"/[locale]/feed.xml">) {
  const locale = resolveLocale((await context.params).locale);
  return new Response(buildNexoraFeed(locale, getStories(locale, false), getDictionary(locale)), {
    headers: { "Content-Type": "application/atom+xml; charset=utf-8" },
  });
}
