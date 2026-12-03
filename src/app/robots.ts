import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/config/site";
import { isPreviewEnabled } from "@/lib/content/visibility";

export default function robots(): MetadataRoute.Robots {
  // A preview deployment exposes drafts: block crawlers entirely.
  if (isPreviewEnabled()) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return {
    // The API and the private statistics panel are not for search engines.
    rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/tools/estadisticas"] },
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
