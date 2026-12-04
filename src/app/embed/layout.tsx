import type { Metadata, Viewport } from "next";
import { siteConfig } from "@/config/site";
import { fontVariables } from "@/styles/fonts";
import "@/styles/globals.css";

/**
 * Root layout for tools embedded in other websites (/embed/…): no site
 * header or footer, just the tool. These pages are not indexed; the tool's
 * own page is the canonical one.
 */
export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  robots: { index: false, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#080b12",
  colorScheme: "dark",
};

export default function EmbedLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={fontVariables}>
      <body>
        <main>{children}</main>
      </body>
    </html>
  );
}
