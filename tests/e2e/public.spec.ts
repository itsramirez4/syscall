import { expect, test, type Page } from "@playwright/test";
import en from "@/content/translations/en";
import es from "@/content/translations/es";
import { allEditorialNotes } from "./editorial";

const mainRoutes = [
  { path: "/", h1: /Entiende la tecnología/ },
  { path: "/nexora", h1: /Historias de la tecnología/ },
  { path: "/clases", h1: /^Clases$/ },
  { path: "/videos", h1: /^Vídeos$/ },
  { path: "/recursos", h1: /^Recursos$/ },
  { path: "/sobre-syscall", h1: /Sobre Syscall/ },
  { path: "/en", h1: /Understand technology/ },
  { path: "/en/nexora", h1: /Stories of technology/ },
  { path: "/en/classes", h1: /^Classes$/ },
  { path: "/en/videos", h1: /^Videos$/ },
  { path: "/en/resources", h1: /^Resources$/ },
  { path: "/en/about", h1: /About Syscall/ },
];

function collectErrors(page: Page) {
  const errors: string[] = [];
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  page.on("pageerror", (error) => errors.push(error.message));
  return errors;
}

test.describe("main routes", () => {
  for (const route of mainRoutes) {
    test(`${route.path} renders without console errors`, async ({ page }) => {
      const errors = collectErrors(page);
      const response = await page.goto(route.path);
      expect(response?.status()).toBe(200);
      await expect(page.getByRole("heading", { level: 1 })).toHaveText(route.h1);
      await expect(page.locator("html")).toHaveAttribute("lang", route.path.startsWith("/en") ? "en" : "es");
      expect(errors).toEqual([]);
    });
  }
});

test("internal links on main pages are not broken", async ({ page, request }) => {
  const hrefs = new Set<string>();
  for (const route of mainRoutes) {
    await page.goto(route.path);
    for (const href of await page.locator('a[href^="/"]').evaluateAll((links) =>
      links.map((link) => link.getAttribute("href") ?? ""),
    )) {
      hrefs.add(href.split("#")[0]);
    }
  }
  expect(hrefs.size).toBeGreaterThan(5);
  for (const href of hrefs) {
    const response = await request.get(href);
    expect(response.status(), href).toBeLessThan(400);
  }
});

test("no placeholder links", async ({ page }) => {
  for (const route of mainRoutes) {
    await page.goto(route.path);
    await expect(page.locator('a[href="#"], a:not([href])')).toHaveCount(0);
  }
});

test("header navigation marks the active section", async ({ page }) => {
  await page.goto("/");
  const nav = page.getByRole("navigation", { name: "Navegación principal" });
  await nav.getByRole("link", { name: "Nexora" }).click();
  await expect(page).toHaveURL(/\/nexora$/);
  await expect(nav.getByRole("link", { name: "Nexora" })).toHaveAttribute("aria-current", "page");
  await page.getByRole("link", { name: /SYSCALL/ }).first().click();
  await expect(page).toHaveURL(/\/$/);
});

test("language switcher keeps the equivalent section", async ({ page }) => {
  await page.goto("/clases");
  await page.getByRole("navigation", { name: "Cambiar idioma" }).getByRole("link", { name: /EN/ }).click();
  await expect(page).toHaveURL(/\/en\/classes$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Classes");
  await page.getByRole("navigation", { name: "Change language" }).getByRole("link", { name: /ES/ }).click();
  await expect(page).toHaveURL(/\/clases$/);
});

test("locale redirects", async ({ request }) => {
  const es = await request.get("/es/nexora", { maxRedirects: 0 });
  expect(es.status()).toBe(308);
  expect(es.headers().location).toMatch(/\/nexora$/);
  const en = await request.get("/en/clases", { maxRedirects: 0 });
  expect(en.status()).toBe(308);
  expect(en.headers().location).toMatch(/\/en\/classes$/);
});

test("drafts are not published", async ({ page, request }) => {
  expect((await request.get("/nexora/primer-computador")).status()).toBe(404);
  expect((await request.get("/clases/redes")).status()).toBe(404);
  expect((await request.get("/clases/redes/modelo-osi")).status()).toBe(404);

  await page.goto("/nexora");
  await expect(page.getByText("Las primeras historias están en preparación")).toBeVisible();
  await page.goto("/clases");
  await expect(page.getByText("Estamos preparando los primeros cursos")).toBeVisible();

  const sitemap = await (await request.get("/sitemap.xml")).text();
  expect(sitemap).not.toContain("primer-computador");
  expect(sitemap).not.toContain("/clases/redes");
  expect(sitemap).toContain("/en/classes");
});

test("home shows honest empty states, no invented metrics", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByText("Estamos preparando los primeros cursos")).toBeVisible();
  await expect(page.getByText("Las primeras historias están en preparación.")).toBeVisible();
  await expect(page.locator("body")).not.toContainText(
    /\d[\d.,]*\s*(visualizaciones|vistas|alumnos|estudiantes|views)|valoraci|★/i,
  );
});

test("404 page keeps identity and offers real routes", async ({ page }) => {
  const response = await page.goto("/esta-ruta-no-existe");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Esta ruta no existe");
  await expect(page).toHaveTitle(/Página no encontrada/);
  await page.getByRole("main").getByRole("link", { name: "Nexora" }).click();
  await expect(page).toHaveURL(/\/nexora$/);

  const en = await page.goto("/en/missing-page");
  expect(en?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("This route does not exist");
});

test("metadata, robots and security headers", async ({ page, request }) => {
  const response = await page.goto("/clases");
  expect(response?.headers()["content-security-policy"]).toContain("default-src 'self'");
  expect(response?.headers()["x-content-type-options"]).toBe("nosniff");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", /\/clases$/);
  await expect(page.locator('link[rel="alternate"][hreflang="en"]')).toHaveAttribute("href", /\/en\/classes$/);
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content", /\/og\/es\/clases$/);
  await expect(page.locator('meta[name="robots"]')).toHaveCount(0);

  const og = await request.get("/og/es/clases");
  expect(og.status()).toBe(200);
  expect(og.headers()["content-type"]).toContain("image/png");

  const robots = await (await request.get("/robots.txt")).text();
  expect(robots).toContain("Allow: /");
  expect(robots).toContain("sitemap.xml");
});

test("editorial notes never appear in the public build (HTML and inlined RSC payload)", async ({ request }) => {
  const notes = allEditorialNotes();
  expect(notes.length).toBeGreaterThan(0);

  const sitemap = await (await request.get("/sitemap.xml")).text();
  const sitemapPaths = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => new URL(match[1]).pathname);
  const paths = new Set([
    ...sitemapPaths,
    ...mainRoutes.map((route) => route.path),
    // Draft URLs must 404 and must not leak notes in the error page either.
    "/nexora/primer-computador",
    "/clases/redes",
  ]);

  // The preview-only label, in every UI language.
  const labels = [es.common.editorialNote, en.common.editorialNote];
  for (const path of paths) {
    const body = await (await request.get(path)).text();
    for (const note of notes) expect(body, `${path} leaks an editorial note`).not.toContain(note);
    for (const label of labels) expect(body, `${path} shows "${label}"`).not.toContain(label);
  }
});

test("without JavaScript, public catalogs show no inert filter controls", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  for (const path of ["/nexora", "/recursos", "/clases"]) {
    await page.goto(path);
    await expect(page.getByRole("main").locator("input, button[aria-pressed]")).toHaveCount(0);
  }
  await context.close();
});

test("reduced motion disables decorative animations", async ({ browser }) => {
  const context = await browser.newContext({ reducedMotion: "reduce" });
  const page = await context.newPage();
  await page.goto("/");
  const revealAnimation = await page
    .locator(".reveal")
    .first()
    .evaluate((element) => getComputedStyle(element).animationName);
  expect(revealAnimation).toBe("none");
  await expect(page.locator(".reveal").first()).toBeVisible();
  await context.close();
});

test("skip link moves focus to the main content", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  const skip = page.getByRole("link", { name: "Saltar al contenido" });
  await expect(skip).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("main#contenido")).toBeFocused();
});
