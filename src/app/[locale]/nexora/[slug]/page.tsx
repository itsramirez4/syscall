import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PreviewBanner } from "@/components/content/PreviewBanner";
import { SourcesList } from "@/components/content/SourcesList";
import { Badge } from "@/components/ui/Badge";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { localeLabels } from "@/config/locales";
import { buildPath } from "@/config/routes";
import { ChapterNav } from "@/features/nexora/story/ChapterNav";
import { StoryBlocks } from "@/features/nexora/story/StoryBlocks";
import { StoryCard } from "@/features/nexora/StoryCard";
import { ResourceCard } from "@/features/recursos/ResourceCard";
import styles from "@/features/nexora/story/Story.module.css";
import { getResources, getVideos, videoPlatformName } from "@/lib/content/catalog";
import {
  getRelatedStories,
  getStories,
  getStoryBySlug,
  getStoryLocales,
  storyMinutes,
  storyPath,
} from "@/lib/content/nexora";
import { isPreviewEnabled, isPublic } from "@/lib/content/visibility";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { format, formatDate } from "@/lib/i18n/format";
import { resolveLocale } from "@/lib/i18n/params";
import { buildMetadata } from "@/lib/metadata/build";

type Props = PageProps<"/[locale]/nexora/[slug]">;

export function generateStaticParams({ params }: { params: { locale: string } }) {
  const locale = resolveLocale(params.locale);
  return getStories(locale).map((entry) => ({ slug: entry.translation.slug }));
}

async function loadEntry(props: Props) {
  const { locale: rawLocale, slug } = await props.params;
  const locale = resolveLocale(rawLocale);
  const entry = getStoryBySlug(locale, slug);
  if (!entry) notFound();
  return entry;
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { story, locale, translation } = await loadEntry(props);
  const alternates = Object.fromEntries(
    getStoryLocales(story).map((item) => [item, storyPath(item, story.translations[item]!)]),
  );
  return buildMetadata({
    locale,
    title: translation.title,
    description: translation.description,
    alternates,
    ogImageKey: `story-${story.id}`,
    type: "article",
    noindex: !isPublic(translation.status),
  });
}

export default async function StoryPage(props: Props) {
  const { story, locale, translation } = await loadEntry(props);
  const dict = getDictionary(locale);
  const copy = dict.nexora;
  const languages = getStoryLocales(story);
  const video = getVideos(locale).find((item) => item.relatedStoryId === story.id);
  const originals = getResources(locale).filter((item) => item.relatedStoryId === story.id);
  const related = getRelatedStories({ story, locale, translation });

  return (
    <article className={styles.story}>
      <div className={styles.progress} aria-hidden="true" />

      <header className={styles.hero}>
        <div className={styles.heroInner}>
          <Breadcrumbs
            label={dict.common.breadcrumb}
            items={[
              { label: dict.nav.home, href: buildPath(locale, "home") },
              { label: dict.nav.nexora, href: buildPath(locale, "nexora") },
              { label: translation.title },
            ]}
          />
          <p className={styles.endorsement}>
            <span className={styles.brand}>Nexora</span> · {copy.endorsement}
          </p>
          <h1 className={styles.title}>{translation.title}</h1>
          {translation.subtitle ? <p className={styles.subtitle}>{translation.subtitle}</p> : null}
          <ul className={styles.meta}>
            <li>
              <Badge tone="accent">{dict.categories[story.category]}</Badge>
            </li>
            <li>
              <Badge>{format(dict.common.minutes, { n: storyMinutes(translation) })}</Badge>
            </li>
            <li>
              <Badge>
                {dict.common.availableIn}: {languages.map((item) => localeLabels[item].short).join(" · ")}
              </Badge>
            </li>
            {translation.updatedAt ? (
              <li>
                <Badge>{format(copy.story.updated, { date: formatDate(locale, translation.updatedAt) })}</Badge>
              </li>
            ) : null}
          </ul>
        </div>
      </header>

      <div className={styles.body}>
        {translation.status !== "published" ? (
          <div className={styles.banner}>
            <PreviewBanner status={translation.status} dict={dict} note={translation.editorialNote} />
          </div>
        ) : null}

        <div className={styles.layout}>
          <aside className={styles.sidebar}>
            {/* Client component: pass only what it renders, not the chapter content. */}
            <ChapterNav
              chapters={translation.chapters.map(({ id, title }) => ({ id, title }))}
              label={copy.story.chapters}
            />
          </aside>

          <div className={styles.chapters}>
            {translation.chapters.map((chapter) => (
              <section key={chapter.id} id={chapter.id} className={styles.chapter} aria-labelledby={`${chapter.id}-title`}>
                {chapter.kicker ? <p className={styles.kicker}>{chapter.kicker}</p> : null}
                <h2 id={`${chapter.id}-title`} className={styles.chapterTitle}>
                  {chapter.title}
                </h2>
                <div className={styles.blocks}>
                  <StoryBlocks
                    locale={locale}
                    blocks={chapter.blocks}
                    sources={story.sources}
                    calloutLabels={copy.callouts}
                    explorerLabels={copy.explorer}
                    bitsLabels={copy.bits}
                    keyExchangeLabels={copy.keyExchange}
                    turingLabels={copy.turing}
                    floatLabels={copy.float}
                    huffmanLabels={copy.huffman}
                    schedulerLabels={copy.scheduler}
                  />
                </div>
              </section>
            ))}

            {video ? (
              <section className={styles.video} aria-labelledby="video-complementario">
                <p className={styles.kicker}>{dict.videos.relatedStory}</p>
                <h2 id="video-complementario" className={styles.chapterTitle}>
                  {video.localTitle}
                </h2>
                <p>{video.localDescription}</p>
                <ButtonLink href={video.url} external={{ srHint: dict.common.externalLink }}>
                  {format(dict.videos.watch, { platform: videoPlatformName(video) })}
                </ButtonLink>
              </section>
            ) : null}

            {originals.length > 0 ? (
              <section className={styles.related} aria-labelledby="lee-el-original">
                <div>
                  <h2 id="lee-el-original" className={styles.chapterTitle}>
                    {copy.story.originals}
                  </h2>
                  <p>{copy.story.originalsLead}</p>
                </div>
                <ul className={styles.relatedList}>
                  {originals.map((item) => (
                    <li key={item.id}>
                      <ResourceCard resource={item} dict={dict} headingLevel="h3" />
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}

            <SourcesList
              locale={locale}
              title={copy.story.sources}
              emptyText={copy.story.sourcesEmpty}
              externalHint={dict.common.externalLink}
              sources={story.sources}
              editorialNotes={{ show: isPreviewEnabled(), label: dict.common.editorialNote }}
            />

            {related.length > 0 ? (
              <section className={styles.related} aria-labelledby="sigue-leyendo">
                <h2 id="sigue-leyendo" className={styles.chapterTitle}>
                  {copy.story.related}
                </h2>
                <ul className={styles.relatedList}>
                  {related.map((item) => (
                    <li key={item.story.id}>
                      <StoryCard entry={item} dict={dict} compact />
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}

            <ButtonLink href={buildPath(locale, "nexora")} variant="ghost">
              {copy.story.backToCatalog}
            </ButtonLink>
          </div>
        </div>
      </div>
    </article>
  );
}
