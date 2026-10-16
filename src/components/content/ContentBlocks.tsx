import Image from "next/image";
import type { ContentBlock, Source } from "@/lib/content/schema";
import styles from "./ContentBlocks.module.css";

export type CalloutLabels = Record<"fact" | "interpretation" | "debated" | "uncertain", string>;

type BlockProps = {
  block: ContentBlock;
  calloutLabels: CalloutLabels;
  sources: readonly Source[];
};

const calloutIcons: Record<keyof CalloutLabels, string> = {
  fact: "✓",
  interpretation: "◇",
  debated: "⇄",
  uncertain: "?",
};

/**
 * Renders the content blocks shared by Nexora stories and Clases lessons.
 * Text is always rendered as text: no HTML from content is ever injected.
 */
export function ContentBlockView({ block, calloutLabels, sources }: BlockProps) {
  switch (block.type) {
    case "paragraphs":
      return (
        <div className={styles.prose}>
          {block.paragraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      );
    case "heading":
      return <h3 className={styles.heading}>{block.text}</h3>;
    case "list": {
      const List = block.ordered ? "ol" : "ul";
      return (
        <List className={styles.list}>
          {block.items.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </List>
      );
    }
    case "callout":
      return (
        <aside className={styles.callout} data-tone={block.tone}>
          <p className={styles.calloutLabel}>
            <span aria-hidden="true" className={styles.calloutIcon}>
              {calloutIcons[block.tone]}
            </span>
            {calloutLabels[block.tone]}
          </p>
          {block.title ? <p className={styles.calloutTitle}>{block.title}</p> : null}
          <p>{block.text}</p>
          {block.sourceIds && block.sourceIds.length > 0 ? (
            <SourceRefs ids={block.sourceIds} sources={sources} />
          ) : null}
        </aside>
      );
    case "code":
      return (
        <figure className={styles.code}>
          {block.caption ? <figcaption>{block.caption}</figcaption> : null}
          <pre tabIndex={0}>
            <code data-language={block.language}>{block.code}</code>
          </pre>
        </figure>
      );
    case "figure":
      return (
        <figure className={styles.figure}>
          <Image
            src={block.image.src}
            alt={block.image.alt}
            width={block.image.width}
            height={block.image.height}
            sizes="(min-width: 60rem) 42rem, 100vw"
          />
          <figcaption>
            {block.caption ? <span>{block.caption}</span> : null}
            <span className={styles.credit}>
              {block.image.credit} · {block.image.license}
            </span>
          </figcaption>
        </figure>
      );
  }
}

/** Numbered links to entries of the SourcesList on the same page. */
export function SourceRefs({ ids, sources }: { ids: readonly string[]; sources: readonly Source[] }) {
  return (
    <p className={styles.refs}>
      {ids.map((id) => {
        const index = sources.findIndex((source) => source.id === id);
        if (index === -1) return null;
        return (
          <a key={id} href={`#fuente-${id}`} className={styles.ref} title={sources[index].title}>
            [{index + 1}]
          </a>
        );
      })}
    </p>
  );
}
