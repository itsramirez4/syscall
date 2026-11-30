import { ImageResponse } from "next/og";
import { locales } from "@/config/locales";
import { isRouteAvailable } from "@/config/routes";
import { getStories } from "@/lib/content/nexora";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { resolveLocale } from "@/lib/i18n/params";

/**
 * Open Graph images, generated at build time for a fixed set of keys
 * (never from arbitrary query text). Referenced by lib/metadata/build.ts.
 */
type ImageCopy = { eyebrow: string; title: string };

function getCopy(locale: (typeof locales)[number], key: string): ImageCopy | undefined {
  const dict = getDictionary(locale);
  const sections: Record<string, ImageCopy> = {
    home: { eyebrow: "SYSCALL", title: dict.home.hero.title },
    nexora: { eyebrow: `NEXORA · ${dict.nexora.endorsement.toUpperCase()}`, title: dict.nexora.hero.title },
    clases: { eyebrow: `SYSCALL · ${dict.nav.clases.toUpperCase()}`, title: dict.clases.hero.lead },
    videos: { eyebrow: "SYSCALL", title: dict.videos.hero.title },
    recursos: { eyebrow: "SYSCALL", title: dict.recursos.hero.title },
    tools: { eyebrow: "SYSCALL TOOLS", title: dict.tools.ogTitle },
    sobre: { eyebrow: "SYSCALL", title: dict.about.title },
  };
  if (Object.hasOwn(sections, key)) return sections[key];
  const story = getStories(locale).find((entry) => `story-${entry.story.id}` === key);
  return story ? { eyebrow: `NEXORA · ${dict.nexora.endorsement.toUpperCase()}`, title: story.translation.title } : undefined;
}

export function generateStaticParams() {
  return locales.flatMap((locale) => [
    ...(["home", "nexora", "clases", "videos", "recursos", "tools", "sobre"] as const)
      .filter((key) => isRouteAvailable(locale, key))
      .map((key) => ({ locale, key })),
    ...getStories(locale).map((entry) => ({ locale, key: `story-${entry.story.id}` })),
  ]);
}

export const dynamicParams = false;

export async function GET(_request: Request, { params }: RouteContext<"/og/[locale]/[key]">) {
  const { locale: rawLocale, key } = await params;
  const copy = getCopy(resolveLocale(rawLocale), key);
  if (!copy) return new Response("Not found", { status: 404 });

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          background: "linear-gradient(135deg, #080B12 0%, #0D1320 60%, #0a2a33 100%)",
          color: "#F4F7FB",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "16px", color: "#00D9FF", fontSize: 28, letterSpacing: 6 }}>
          <div style={{ width: 20, height: 20, background: "#00D9FF" }} />
          {copy.eyebrow}
        </div>
        <div style={{ display: "flex", fontSize: 64, fontWeight: 700, lineHeight: 1.1, maxWidth: 1000 }}>{copy.title}</div>
        <div style={{ display: "flex", height: 4, width: 240, background: "#00D9FF" }} />
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
