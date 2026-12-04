import { NextResponse, type NextRequest } from "next/server";
import { resolveRequestPath } from "@/config/routes";

/**
 * Locale routing:
 *  - Spanish (default) has no prefix: /nexora → internal /es/nexora
 *  - Other locales are prefixed and use localized segments:
 *    /en/classes → internal /en/clases
 *  - /es/... redirects to the unprefixed canonical URL.
 * See I18N.md.
 */
export function proxy(request: NextRequest) {
  const decision = resolveRequestPath(request.nextUrl.pathname);
  const url = request.nextUrl.clone();
  url.pathname = decision.pathname;
  return decision.type === "redirect"
    ? NextResponse.redirect(url, 308)
    : NextResponse.rewrite(url);
}

export const config = {
  matcher: [
    // Skip Next internals, the OG image endpoint, the API, embeddable tools and any path with a file extension.
    "/((?!_next|og/|api/|embed/|.*[.].*).*)",
    // The Nexora feed has an extension but is localized: /feed.xml → /es/feed.xml.
    "/feed.xml",
    "/:locale/feed.xml",
  ],
};
