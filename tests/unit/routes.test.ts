import { describe, expect, it } from "vitest";
import { buildPath, isRouteAvailable, parsePublicPath, resolveRequestPath } from "@/config/routes";
import { getSwitchTarget } from "@/lib/i18n/switch";

describe("buildPath", () => {
  it("omits the prefix for the default locale", () => {
    expect(buildPath("es", "home")).toBe("/");
    expect(buildPath("es", "clases", "redes")).toBe("/clases/redes");
  });

  it("prefixes and localizes segments for other locales", () => {
    expect(buildPath("en", "home")).toBe("/en");
    expect(buildPath("en", "clases")).toBe("/en/classes");
    expect(buildPath("en", "sobre")).toBe("/en/about");
  });
});

describe("resolveRequestPath (proxy)", () => {
  it("rewrites unprefixed paths to the default locale", () => {
    expect(resolveRequestPath("/")).toEqual({ type: "rewrite", pathname: "/es" });
    expect(resolveRequestPath("/nexora/primer-computador")).toEqual({
      type: "rewrite",
      pathname: "/es/nexora/primer-computador",
    });
  });

  it("maps localized segments to internal folders", () => {
    expect(resolveRequestPath("/en/classes/redes")).toEqual({ type: "rewrite", pathname: "/en/clases/redes" });
    expect(resolveRequestPath("/en/about")).toEqual({ type: "rewrite", pathname: "/en/sobre-syscall" });
  });

  it("routes the localized feed (see the proxy matcher)", () => {
    expect(resolveRequestPath("/feed.xml")).toEqual({ type: "rewrite", pathname: "/es/feed.xml" });
    expect(resolveRequestPath("/en/feed.xml")).toEqual({ type: "rewrite", pathname: "/en/feed.xml" });
    expect(resolveRequestPath("/es/feed.xml")).toEqual({ type: "redirect", pathname: "/feed.xml" });
  });

  it("redirects the explicit default prefix to the canonical URL", () => {
    expect(resolveRequestPath("/es")).toEqual({ type: "redirect", pathname: "/" });
    expect(resolveRequestPath("/es/nexora")).toEqual({ type: "redirect", pathname: "/nexora" });
  });

  it("redirects internal segments used with a foreign locale", () => {
    expect(resolveRequestPath("/en/clases/redes")).toEqual({ type: "redirect", pathname: "/en/classes/redes" });
  });

  it("lets unknown paths fall through to the 404 page", () => {
    expect(resolveRequestPath("/classes")).toEqual({ type: "rewrite", pathname: "/es/classes" });
  });
});

describe("parsePublicPath", () => {
  it("detects locale, section and rest", () => {
    expect(parsePublicPath("/en/classes/redes")).toEqual({ locale: "en", route: "clases", rest: ["redes"] });
    expect(parsePublicPath("/")).toEqual({ locale: "es", route: "home", rest: [] });
    expect(parsePublicPath("/nada")).toEqual({ locale: "es", route: null, rest: [] });
  });
});

describe("getSwitchTarget", () => {
  const table = [
    { es: "/nexora/primer-computador", en: "/en/nexora/first-computer" },
    { es: "/nexora/solo-en-espanol" },
    { es: "/clases/redes" },
  ];

  it("keeps the user on the equivalent page", () => {
    expect(getSwitchTarget("/nexora/primer-computador", "en", table)).toBe("/en/nexora/first-computer");
    expect(getSwitchTarget("/en/nexora/first-computer", "es", table)).toBe("/nexora/primer-computador");
  });

  it("maps section indexes", () => {
    expect(getSwitchTarget("/nexora", "en", table)).toBe("/en/nexora");
    expect(getSwitchTarget("/en/about", "es", table)).toBe("/sobre-syscall");
  });

  it("falls back to the section index when there is no translation", () => {
    expect(getSwitchTarget("/nexora/solo-en-espanol", "en", table)).toBe("/en/nexora");
  });

  it("falls back to home when the section does not exist in the target locale", () => {
    expect(getSwitchTarget("/clases", "en", table)).toBe("/en");
    expect(getSwitchTarget("/clases/redes", "en", table)).toBe("/en");
    expect(getSwitchTarget("/videos", "en", table)).toBe("/en");
    expect(getSwitchTarget("/recursos", "en", table)).toBe("/en");
    expect(getSwitchTarget("/tools", "en", table)).toBe("/en");
  });

  it("falls back to home for unknown pages", () => {
    expect(getSwitchTarget("/no-existe", "en", table)).toBe("/en");
  });
});

describe("isRouteAvailable", () => {
  it("publishes only Nexora, home and about in English", () => {
    for (const route of ["home", "nexora", "sobre"] as const) expect(isRouteAvailable("en", route)).toBe(true);
    for (const route of ["clases", "videos", "recursos", "tools"] as const) expect(isRouteAvailable("en", route)).toBe(false);
  });

  it("publishes every section in Spanish", () => {
    for (const route of ["home", "nexora", "clases", "videos", "recursos", "tools", "sobre"] as const) {
      expect(isRouteAvailable("es", route)).toBe(true);
    }
  });
});
