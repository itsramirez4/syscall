import type { Locale } from "@/config/locales";
import { textFor, type Source } from "@/lib/content/schema";
import styles from "./SourcesList.module.css";

type SourcesListProps = {
  locale: Locale;
  title: string;
  emptyText: string;
  externalHint: string;
  sources: readonly Source[];
  /**
   * Editorial notes are already stripped from public data by the content
   * loaders; this is a second, explicit guard. Pass `isPreviewEnabled()`.
   */
  editorialNotes?: { show: boolean; label: string };
};

export function SourcesList({ locale, title, emptyText, externalHint, sources, editorialNotes }: SourcesListProps) {
  return (
    <section className={styles.sources} aria-labelledby="fuentes">
      <h2 id="fuentes" className={styles.title}>
        {title}
      </h2>
      {sources.length === 0 ? (
        <p className={styles.empty}>{emptyText}</p>
      ) : (
        <ol className={styles.list}>
          {sources.map((source) => {
            const sourceTitle = textFor(source.title, locale);
            const author = source.author && textFor(source.author, locale);
            const publisher = source.publisher && textFor(source.publisher, locale);
            const note = source.note && textFor(source.note, locale);
            return (
              <li key={source.id} id={`fuente-${source.id}`} className={styles.item}>
                <span className={styles.citation}>
                  {author ? <span>{author}. </span> : null}
                  {source.url ? (
                    <a href={source.url} target="_blank" rel="noopener noreferrer">
                      <cite>{sourceTitle}</cite>
                      <span className="visually-hidden"> {externalHint}</span>
                    </a>
                  ) : (
                    <cite>{sourceTitle}</cite>
                  )}
                  {publisher ? <span>. {publisher}</span> : null}
                  {source.year ? <span>, {source.year}</span> : null}.
                </span>
                {note ? <span className={styles.note}>{note}</span> : null}
                {editorialNotes?.show && source.editorialNote ? (
                  <span className={styles.editorialNote}>
                    <strong>{editorialNotes.label}:</strong> {source.editorialNote}
                  </span>
                ) : null}
              </li>
            );
          })}
        </ol>
      )}
    </section>
  );
}
