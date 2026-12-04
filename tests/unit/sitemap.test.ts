import { expect, it } from "vitest";
import sitemap from "@/app/sitemap";
it("has no duplicate URLs and lists every network tool page", () => {
  const urls = sitemap().map((entry) => entry.url);
  expect(urls.length - new Set(urls).size).toBe(0);
  for (const path of ["/tools/calculadora-vlsm", "/tools/resumen-rutas", "/tools/chuletas", "/tools/tabla-cidr", "/tools/mi-ip", "/tools/calculadora-ipv6"]) expect(urls.some((u) => u.endsWith(path)), path).toBe(true);
});
