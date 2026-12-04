import { describe, expect, it } from "vitest";
import { resolveSiteUrl } from "@/config/site";

describe("resolveSiteUrl", () => {
  it("uses NEXT_PUBLIC_SITE_URL first, without a trailing slash", () => {
    expect(resolveSiteUrl({ NEXT_PUBLIC_SITE_URL: "https://syscall.es/", VERCEL_PROJECT_PRODUCTION_URL: "x.vercel.app" })).toBe(
      "https://syscall.es",
    );
  });
  it("falls back to Vercel's production address, never localhost on Vercel", () => {
    expect(resolveSiteUrl({ VERCEL_PROJECT_PRODUCTION_URL: "syscall-seven.vercel.app" })).toBe("https://syscall-seven.vercel.app");
  });
  it("uses localhost only outside Vercel", () => {
    expect(resolveSiteUrl({})).toBe("http://localhost:3000");
  });
});
