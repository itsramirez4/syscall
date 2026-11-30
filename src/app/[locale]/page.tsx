import type { Metadata } from "next";
import { ClasesShowcase } from "@/features/home/ClasesShowcase";
import { Ecosystem } from "@/features/home/Ecosystem";
import { HomeHero } from "@/features/home/HomeHero";
import { MoreSections } from "@/features/home/MoreSections";
import { NexoraShowcase } from "@/features/home/NexoraShowcase";
import { ToolsShowcase } from "@/features/home/ToolsShowcase";
import { isRouteAvailable } from "@/config/routes";
import { getResources, getTools, getVideos } from "@/lib/content/catalog";
import { getCourses } from "@/lib/content/clases";
import { getStories } from "@/lib/content/nexora";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { resolveLocale } from "@/lib/i18n/params";
import { buildMetadata, sectionAlternates } from "@/lib/metadata/build";

export async function generateMetadata({ params }: PageProps<"/[locale]">): Promise<Metadata> {
  const locale = resolveLocale((await params).locale);
  const dict = getDictionary(locale);
  return buildMetadata({
    locale,
    title: dict.home.metaTitle,
    absoluteTitle: true,
    description: dict.meta.siteDescription,
    alternates: sectionAlternates("home"),
    ogImageKey: "home",
  });
}

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const locale = resolveLocale((await params).locale);
  const dict = getDictionary(locale);
  const [firstStory] = getStories(locale);

  return (
    <>
      <HomeHero locale={locale} dict={dict} />
      <NexoraShowcase locale={locale} dict={dict} firstStory={firstStory} />
      {isRouteAvailable(locale, "clases") ? (
        <ClasesShowcase locale={locale} dict={dict} courseCount={getCourses(locale).length} />
      ) : null}
      {isRouteAvailable(locale, "tools") ? <ToolsShowcase locale={locale} dict={dict} tools={getTools(locale)} /> : null}
      <MoreSections
        locale={locale}
        dict={dict}
        videoCount={getVideos(locale).length}
        resourceCount={getResources(locale).length}
      />
      <Ecosystem locale={locale} dict={dict} />
    </>
  );
}
