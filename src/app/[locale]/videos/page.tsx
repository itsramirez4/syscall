import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/layout/PageHero";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { EmptyState } from "@/components/ui/EmptyState";
import styles from "@/features/videos/Videos.module.css";
import { getVideos } from "@/lib/content/catalog";
import { getStories, storyPath } from "@/lib/content/nexora";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { format, formatDate } from "@/lib/i18n/format";
import { resolveLocale } from "@/lib/i18n/params";
import { buildMetadata, sectionAlternates } from "@/lib/metadata/build";

const platformNames = { youtube: "YouTube", vimeo: "Vimeo", other: "" } as const;

export async function generateMetadata({ params }: PageProps<"/[locale]/videos">): Promise<Metadata> {
  const locale = resolveLocale((await params).locale);
  const dict = getDictionary(locale);
  return buildMetadata({
    locale,
    title: dict.videos.metaTitle,
    description: dict.videos.metaDescription,
    alternates: sectionAlternates("videos"),
    ogImageKey: "videos",
  });
}

export default async function VideosPage({ params }: PageProps<"/[locale]/videos">) {
  const locale = resolveLocale((await params).locale);
  const dict = getDictionary(locale);
  const copy = dict.videos;
  const videos = getVideos(locale);
  const stories = getStories(locale);

  return (
    <>
      <PageHero title={copy.hero.title} lead={copy.hero.lead} />
      <Container>
        <section className={styles.section} aria-label={copy.hero.title}>
          {videos.length === 0 ? (
            <EmptyState title={copy.emptyTitle} text={copy.emptyText} />
          ) : (
            <ul className={styles.list}>
              {videos.map((video) => {
                const story = stories.find((entry) => entry.story.id === video.relatedStoryId);
                const platform = video.platformLabel ?? platformNames[video.platform];
                return (
                  <li key={video.id} className={styles.card}>
                    <div className={styles.badges}>
                      <Badge tone="accent">{dict.categories[video.category]}</Badge>
                      <Badge>{formatDate(locale, video.publishedAt)}</Badge>
                    </div>
                    <h2 className={styles.title}>{video.localTitle}</h2>
                    <p className={styles.text}>{video.localDescription}</p>
                    {story ? (
                      <p className={styles.related}>
                        {copy.relatedStory}:{" "}
                        <Link href={storyPath(locale, story.translation)}>{story.translation.title}</Link>
                      </p>
                    ) : null}
                    <ButtonLink href={video.url} variant="secondary" external={{ srHint: dict.common.externalLink }}>
                      {format(copy.watch, { platform })}
                    </ButtonLink>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      </Container>
    </>
  );
}
