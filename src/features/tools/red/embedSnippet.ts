/** HTML another website pastes to embed a tool. The visible link is what gives Syscall the backlink. */
export function embedSnippet({ embedUrl, pageUrl, title, height, caption }: { embedUrl: string; pageUrl: string; title: string; height: number; caption: string }): string {
  const escape = (text: string) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  return [
    `<iframe src="${escape(embedUrl)}" title="${escape(title)} · Syscall Tools" width="100%" height="${height}" style="border:0;max-width:960px" loading="lazy"></iframe>`,
    `<p><a href="${escape(pageUrl)}">${escape(title)}</a> · ${escape(caption)}</p>`,
  ].join("\n");
}
