import type { EditorialStatus } from "./schema";

/**
 * Preview mode shows non-published content (with a banner + noindex).
 * Enabled by default in `next dev`, disabled in production builds unless
 * SYSCALL_CONTENT_PREVIEW=true is set explicitly.
 */
export function isPreviewEnabled(): boolean {
  const flag = process.env.SYSCALL_CONTENT_PREVIEW;
  if (flag === "true") return true;
  if (flag === "false") return false;
  return process.env.NODE_ENV === "development";
}

/** Only `published` content is public. Everything else needs preview mode. */
export function isVisible(status: EditorialStatus, preview: boolean = isPreviewEnabled()): boolean {
  return status === "published" || preview;
}

export function isPublic(status: EditorialStatus): boolean {
  return status === "published";
}
