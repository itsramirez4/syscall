import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

/**
 * Content Security Policy.
 * Next.js inlines bootstrap scripts, so `script-src` needs 'unsafe-inline'
 * unless we move to nonce-based CSP (which forces dynamic rendering).
 * See ARCHITECTURE.md → "Seguridad".
 */
const cspDirectives = (frameAncestors: string) => [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  `connect-src 'self'${isDev ? " ws: wss:" : ""}`,
  "frame-src 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  `frame-ancestors ${frameAncestors}`,
].join("; ");

const csp = cspDirectives("'none'");
/** /embed/* is the only part of the site other websites may show in an iframe. */
const embedCsp = cspDirectives("*");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
  },
  ...(isDev
    ? []
    : [
        {
          key: "Strict-Transport-Security",
          value: "max-age=63072000; includeSubDomains",
        },
      ]),
];

/** Same headers, but framable by any site: no X-Frame-Options and frame-ancestors *. */
const embedHeaders = securityHeaders
  .filter((header) => header.key !== "X-Frame-Options")
  .map((header) => (header.key === "Content-Security-Policy" ? { ...header, value: embedCsp } : header));

const nextConfig: NextConfig = {
  // Separate output dir lets the e2e suite build a preview variant side by side.
  distDir: process.env.NEXT_DIST_DIR || ".next",
  poweredByHeader: false,
  // Cache Components is disabled on purpose: this is a file-based content site
  // where catalogs can legitimately be empty (Cache Components rejects empty
  // generateStaticParams). See ARCHITECTURE.md → "Renderizado".
  cacheComponents: false,
  async headers() {
    return [
      // Everything except /embed/… may not be framed.
      { source: "/((?!embed(?:/|$)).*)", headers: securityHeaders },
      { source: "/embed/:path*", headers: embedHeaders },
    ];
  },
};

export default nextConfig;
