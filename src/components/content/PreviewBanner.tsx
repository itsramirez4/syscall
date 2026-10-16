import type { EditorialStatus } from "@/lib/content/schema";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { format } from "@/lib/i18n/format";
import styles from "./PreviewBanner.module.css";

type PreviewBannerProps = {
  status: EditorialStatus;
  dict: Dictionary;
  note?: string;
};

/** Shown on non-published content, which is only reachable in preview mode. */
export function PreviewBanner({ status, dict, note }: PreviewBannerProps) {
  if (status === "published") return null;
  const label = dict.common.status[status];
  return (
    <div className={styles.banner} role="note">
      <p className={styles.title}>
        <span aria-hidden="true">⚠ </span>
        {dict.common.previewBanner.title} · {label}
      </p>
      <p>{format(dict.common.previewBanner.text, { status: label })}</p>
      {note ? <p className={styles.note}>{note}</p> : null}
    </div>
  );
}
