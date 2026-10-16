import { Badge } from "@/components/ui/Badge";
import type { LocalizedResource } from "@/lib/content/catalog";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { format } from "@/lib/i18n/format";
import styles from "./Recursos.module.css";

export function ResourceCard({ resource, dict }: { resource: LocalizedResource; dict: Dictionary }) {
  const copy = dict.recursos;
  const isExternal = /^https?:\/\//.test(resource.url);
  const languageName = new Intl.DisplayNames([resource.language], { type: "language" }).of(resource.language);

  return (
    <article className={styles.card}>
      <div className={styles.badges}>
        <Badge tone="accent">{copy.types[resource.type]}</Badge>
        <Badge>{dict.categories[resource.category]}</Badge>
        {resource.status !== "published" ? <Badge tone="warning">{dict.common.status[resource.status]}</Badge> : null}
      </div>
      <h2 className={styles.title}>
        <a
          href={resource.url}
          className={styles.link}
          {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : { download: "" })}
        >
          {resource.title}
          {isExternal ? (
            <>
              <span aria-hidden="true"> ↗</span>
              <span className="visually-hidden"> {dict.common.externalLink}</span>
            </>
          ) : null}
        </a>
      </h2>
      <p className={styles.text}>{resource.localDescription}</p>
      <ul className={styles.meta}>
        <li>{format(copy.by, { source: resource.source })}</li>
        {languageName ? <li>{format(copy.language, { language: languageName })}</li> : null}
        {resource.license ? <li>{format(copy.license, { license: resource.license })}</li> : null}
      </ul>
    </article>
  );
}
