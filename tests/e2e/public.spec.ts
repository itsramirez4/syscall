import { expect, test, type Page } from "@playwright/test";
import en from "@/content/translations/en";
import es from "@/content/translations/es";
import { allEditorialNotes } from "./editorial";
import { generateExercise, seededRandom, solve } from "@/features/tools/subnetting/exercises";

const mainRoutes = [
  { path: "/", h1: /Entiende la tecnología/ },
  { path: "/nexora", h1: /Historias de la tecnología/ },
  { path: "/clases", h1: /^Clases$/ },
  { path: "/videos", h1: /^Vídeos$/ },
  { path: "/recursos", h1: /^Recursos$/ },
  { path: "/tools", h1: /^Syscall Tools$/ },
  { path: "/sobre-syscall", h1: /Sobre Syscall/ },
  { path: "/en", h1: /Understand technology/ },
  { path: "/en/nexora", h1: /Stories of technology/ },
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
  await page.goto("/sobre-syscall");
  await page.getByRole("navigation", { name: "Cambiar idioma" }).getByRole("link", { name: /EN/ }).click();
  await expect(page).toHaveURL(/\/en\/about$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("About Syscall");
  await page.getByRole("navigation", { name: "Change language" }).getByRole("link", { name: /ES/ }).click();
  await expect(page).toHaveURL(/\/sobre-syscall$/);
});

test("English only publishes Nexora: other sections are hidden and return 404", async ({ page, request }) => {
  const sitemap = await (await request.get("/sitemap.xml")).text();
  for (const path of ["/en/classes", "/en/videos", "/en/resources"]) {
    expect((await request.get(path)).status(), path).toBe(404);
    expect(sitemap).not.toContain(path);
  }
  expect(sitemap).toContain("/en/nexora");

  await page.goto("/videos");
  await expect(page.locator('link[rel="alternate"][hreflang="en"]')).toHaveCount(0);
  await page.getByRole("navigation", { name: "Cambiar idioma" }).getByRole("link", { name: /EN/ }).click();
  await expect(page).toHaveURL(/\/en$/);

  await expect(page.getByRole("navigation", { name: "Main navigation" }).getByRole("link", { name: "Nexora" })).toBeVisible();
  for (const name of ["Classes", "Videos", "Resources"]) {
    await expect(page.getByRole("link", { name, exact: true })).toHaveCount(0);
  }
  await expect(page.getByRole("main")).not.toContainText(/classes|courses|resources|videos/i);
});

test("locale redirects", async ({ request }) => {
  const es = await request.get("/es/nexora", { maxRedirects: 0 });
  expect(es.status()).toBe(308);
  expect(es.headers().location).toMatch(/\/nexora$/);
  const en = await request.get("/en/clases", { maxRedirects: 0 });
  expect(en.status()).toBe(308);
  expect(en.headers().location).toMatch(/\/en\/classes$/);
});

const PUBLISHED_STORIES = [
  "/nexora/primer-computador",
  "/nexora/quien-invento-internet",
  "/nexora/ada-lovelace-primera-programadora",
  "/nexora/por-que-binario",
  "/nexora/clave-publica",
  "/nexora/problemas-imposibles",
  "/nexora/puede-pensar-una-maquina",
  "/nexora/coma-flotante",
  "/nexora/cuanto-pesa-un-mensaje",
  "/nexora/llamadas-al-sistema",
  "/en/nexora/first-computer",
  "/en/nexora/who-invented-the-internet",
  "/en/nexora/ada-lovelace-first-programmer",
  "/en/nexora/why-binary",
  "/en/nexora/public-key-cryptography",
  "/en/nexora/unsolvable-problems",
  "/en/nexora/can-machines-think",
  "/en/nexora/floating-point",
  "/en/nexora/how-much-does-a-message-weigh",
  "/en/nexora/system-calls",
];

/** None right now: every registered story is published. Unpublished story URLs go here. */
const DRAFT_STORIES: string[] = [];

test("published stories are public; drafts are not", async ({ page, request }) => {
  const sitemap = await (await request.get("/sitemap.xml")).text();
  for (const path of PUBLISHED_STORIES) {
    expect((await request.get(path)).status(), path).toBe(200);
    expect(sitemap).toContain(path);
  }

  for (const path of DRAFT_STORIES) {
    expect((await request.get(path)).status(), path).toBe(404);
    expect(sitemap).not.toContain(path);
  }

  // The example course is still a draft.
  expect((await request.get("/clases/redes")).status()).toBe(404);
  expect((await request.get("/clases/redes/modelo-osi")).status()).toBe(404);
  expect(sitemap).not.toContain("/clases/redes");

  await page.goto("/nexora");
  await expect(page.getByText("Las primeras historias están en preparación")).toHaveCount(0);
  await expect(page.getByRole("link", { name: /¿Fue Ada Lovelace la primera programadora\?/ })).toBeVisible();
  await page.goto("/clases");
  await expect(page.getByText("Estamos preparando los primeros cursos")).toBeVisible();
});

test("each story page is entirely in its own language, sources included", async ({ page }) => {
  const spanishOnly = /n\.º|ª ed\.|informe técnico|traducción y notas|Departamento de Defensa|Entradas de|Capítulo VIII/;
  for (const path of PUBLISHED_STORIES.filter((path) => path.startsWith("/en/"))) {
    await page.goto(path);
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await expect(page.getByRole("main"), path).not.toContainText(spanishOnly);
    // Reference tooltips use the localized source title too.
    for (const title of await page.locator('a[href^="#fuente-"]').evaluateAll((links) => links.map((a) => a.getAttribute("title") ?? ""))) {
      expect(title, path).not.toMatch(spanishOnly);
    }
  }

  await page.goto("/en/nexora/first-computer");
  await expect(page.getByRole("main")).toContainText("A History of Modern Computing (2nd ed.)");
  await page.goto("/nexora/primer-computador");
  await expect(page.getByRole("main")).toContainText("A History of Modern Computing (2.ª ed.)");
  await expect(page.getByRole("main")).not.toContainText("2nd ed.");
});

test("published story shows no draft banner and is indexable", async ({ page }) => {
  await page.goto("/nexora/primer-computador");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("¿Cuál fue el primer computador?");
  await expect(page.getByText("Vista previa editorial")).toHaveCount(0);
  await expect(page.locator('meta[name="robots"][content*="noindex"]')).toHaveCount(0);
});

test("home shows honest empty states, no invented metrics", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByText("Estamos preparando los primeros cursos")).toBeVisible();
  await expect(page.getByText("¿Cuál fue el primer computador?").first()).toBeVisible();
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
  const response = await page.goto("/nexora");
  expect(response?.headers()["content-security-policy"]).toContain("default-src 'self'");
  expect(response?.headers()["x-content-type-options"]).toBe("nosniff");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", /\/nexora$/);
  await expect(page.locator('link[rel="alternate"][hreflang="en"]')).toHaveAttribute("href", /\/en\/nexora$/);
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content", /\/og\/es\/nexora$/);
  await expect(page.locator('meta[name="robots"]')).toHaveCount(0);

  const og = await request.get("/og/es/clases");
  expect(og.status()).toBe(200);
  expect(og.headers()["content-type"]).toContain("image/png");
  expect((await request.get("/og/en/clases")).status()).toBe(404);

  const robots = await (await request.get("/robots.txt")).text();
  expect(robots).toContain("Allow: /");
  expect(robots).toContain("sitemap.xml");
});

test("editorial notes never appear in the public build (HTML and inlined RSC payload)", async ({ request }) => {
  // Walks the whole sitemap, which grows with every tool page (one per port…).
  test.setTimeout(120_000);
  const notes = allEditorialNotes();
  expect(notes.length).toBeGreaterThan(0);

  const sitemap = await (await request.get("/sitemap.xml")).text();
  const sitemapPaths = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => new URL(match[1]).pathname);
  const paths = new Set([
    ...sitemapPaths,
    ...mainRoutes.map((route) => route.path),
    // Published stories (whose sources carry notes) and draft URLs, which must
    // 404 without leaking notes in the error page either.
    ...PUBLISHED_STORIES,
    ...DRAFT_STORIES,
    "/clases/redes",
  ]);

  // The preview-only label, in every UI language.
  const labels = [es.common.editorialNote, en.common.editorialNote];
  const list = [...paths];
  for (let i = 0; i < list.length; i += 8) {
    const batch = list.slice(i, i + 8);
    const bodies = await Promise.all(batch.map(async (path) => (await request.get(path)).text()));
    batch.forEach((path, j) => {
      for (const note of notes) expect(bodies[j], `${path} leaks an editorial note`).not.toContain(note);
      for (const label of labels) expect(bodies[j], `${path} shows "${label}"`).not.toContain(label);
    });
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

test("each story ends with three related stories in its own language", async ({ page, request }) => {
  for (const [path, heading, prefix] of [
    ["/nexora/llamadas-al-sistema", "Sigue leyendo", "/nexora/"],
    ["/en/nexora/system-calls", "Keep reading", "/en/nexora/"],
  ] as const) {
    await page.goto(path);
    const section = page.getByRole("region", { name: heading });
    const links = section.getByRole("link");
    await expect(links).toHaveCount(3);
    for (const href of await links.evaluateAll((items) => items.map((a) => a.getAttribute("href") ?? ""))) {
      expect(href, path).toMatch(new RegExp(`^${prefix}[a-z0-9-]+$`));
      expect(href, path).not.toBe(path);
      expect((await request.get(href)).status(), href).toBe(200);
    }
  }
  // The editor's first pick comes first.
  await page.goto("/nexora/llamadas-al-sistema");
  await expect(page.getByRole("region", { name: "Sigue leyendo" }).getByRole("link").first()).toHaveAttribute(
    "href",
    "/nexora/primer-computador",
  );
});

test("the Nexora feed lists every published story in each language and is discoverable", async ({ page, request }) => {
  const published = new Set(PUBLISHED_STORIES);
  for (const [path, locale] of [
    ["/feed.xml", "es"],
    ["/en/feed.xml", "en"],
  ] as const) {
    const response = await request.get(path);
    expect(response.status(), path).toBe(200);
    expect(response.headers()["content-type"]).toContain("application/atom+xml");
    const xml = await response.text();
    expect(xml).toContain(`xml:lang="${locale}"`);
    const links = [...xml.matchAll(/<link rel="alternate" type="text\/html" href="https?:\/\/[^/"]+([^"]*)"\/>/g)]
      .map((match) => match[1])
      .filter((href) => href.includes("/nexora/"));
    const expected = PUBLISHED_STORIES.filter((story) => story.startsWith("/en/") === (locale === "en"));
    expect(links.sort(), path).toEqual([...expected].sort());
    for (const href of links) expect(published.has(href), href).toBe(true);
    for (const note of allEditorialNotes()) expect(xml).not.toContain(note);
  }

  const redirect = await request.get("/es/feed.xml", { maxRedirects: 0 });
  expect(redirect.status()).toBe(308);
  expect(redirect.headers().location).toMatch(/\/feed\.xml$/);

  await page.goto("/en/nexora/system-calls");
  await expect(page.locator('link[rel="alternate"][type="application/atom+xml"]')).toHaveAttribute("href", /\/en\/feed\.xml$/);
  await page.goto("/");
  await expect(page.locator('link[rel="alternate"][type="application/atom+xml"]')).toHaveAttribute("href", /[^n]\/feed\.xml$/);
  await expect(page.getByRole("contentinfo").getByRole("link", { name: "Nuevas historias por RSS (Atom)" })).toHaveAttribute(
    "href",
    "/feed.xml",
  );
});

test("published original documents are listed in Recursos and at the end of their story", async ({ page, request }) => {
  await page.goto("/recursos");
  await expect(page.getByRole("main").getByRole("heading", { level: 2 })).toHaveCount(10);
  await expect(page.getByRole("main").getByText("Documento original").first()).toBeVisible();

  await page.goto("/nexora/clave-publica");
  const originals = page.getByRole("region", { name: "Lee el original" });
  await expect(originals.getByRole("heading", { level: 3 })).toHaveCount(2);
  await expect(originals.getByText("En revisión")).toHaveCount(0);

  const sitemap = await (await request.get("/sitemap.xml")).text();
  expect(sitemap).toContain("/recursos");
});

test("Syscall Tools lists every tool and only links the ones that can be used", async ({ page, request }) => {
  await page.goto("/tools");
  const main = page.getByRole("main");
  await expect(main.getByRole("article")).toHaveCount(15);
  await expect(main.getByText("Próximamente").first()).toBeVisible();
  // Only usable tools link to their page; upcoming ones have no link.
  await expect(main.getByRole("article").getByRole("link")).toHaveCount(8);
  await expect(main.getByRole("link", { name: "Entrenador de subnetting" })).toHaveAttribute("href", "/tools/subnetting");
  await expect(main.getByRole("link", { name: "Navaja suiza de red" })).toHaveAttribute("href", "/tools/navaja-suiza");
  for (const [name, href] of [
    ["Calculadora VLSM", "/tools/calculadora-vlsm"],
    ["Resumen de rutas", "/tools/resumen-rutas"],
    ["Chuletas de comandos", "/tools/chuletas"],
    ["Tabla CIDR", "/tools/tabla-cidr"],
    ["¿Cuál es mi IP?", "/tools/mi-ip"],
    ["Banco de preguntas de redes", "/tools/preguntas"],
  ]) {
    await expect(main.getByRole("link", { name, exact: true })).toHaveAttribute("href", href);
  }
  await expect(page.getByRole("navigation", { name: "Navegación principal" }).getByRole("link", { name: "Tools" })).toHaveAttribute(
    "href",
    "/tools",
  );

  await page.goto("/");
  const homeTools = page.getByRole("region", { name: "Practica redes y sistemas con herramientas gratuitas." });
  await expect(homeTools.getByRole("listitem")).toHaveCount(4);
  await expect(homeTools.getByRole("link", { name: "Ver todas las herramientas" })).toHaveAttribute("href", "/tools");

  expect((await request.get("/en/tools")).status()).toBe(404);
  const sitemap = await (await request.get("/sitemap.xml")).text();
  expect(sitemap).toContain("/tools");
  expect(sitemap).toContain("/tools/subnetting");
  expect(sitemap).toContain("/tools/navaja-suiza");
  expect(sitemap).not.toContain("/en/tools");
});

test("the subnetting trainer checks answers, explains them and keeps session stats", async ({ page }) => {
  const errors = collectErrors(page);
  await page.goto("/tools/subnetting");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Entrenador de subnetting");

  // The first exercise is seeded, so its solution is known here too.
  const solution = solve(generateExercise("subred", "facil", seededRandom(2026)));
  await page.getByLabel("Dirección de red").fill(solution.network);
  await page.getByLabel("Broadcast").fill(solution.broadcast);
  await page.getByLabel("Primer host").fill(solution.firstHost);
  await page.getByLabel("Último host").fill("192.168.0");
  await page.getByLabel("Hosts útiles").fill(solution.hosts);
  await page.getByRole("button", { name: "Comprobar" }).click();

  await expect(page.getByRole("status")).toHaveText(/Casi/);
  await expect(page.getByText(`Formato no válido · solución: ${solution.lastHost}`)).toBeVisible();
  await expect(page.getByRole("heading", { name: "Cómo se resuelve" })).toBeVisible();
  await expect(page.getByRole("button", { name: /Siguiente ejercicio/ })).toBeFocused();

  // Same-subnet questions are answered with one click.
  await page.getByRole("group", { name: "Ejercicio" }).getByRole("button", { name: "¿Misma subred?" }).click();
  await page.getByRole("button", { name: "Ver la solución" }).click();
  await expect(page.getByRole("status")).toHaveText(/Esta es la solución/);

  const stats = page.getByRole("complementary", { name: "Tu sesión" });
  await expect(stats.getByText("Datos de una subred")).toBeVisible();
  await expect(stats.getByText("¿Misma subred?")).toBeVisible();
  expect(errors).toEqual([]);
});

test("without JavaScript the trainer shows a solved example", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto("/tools/subnetting");
  const solution = solve(generateExercise("subred", "facil", seededRandom(2026)));
  await expect(page.getByText(solution.broadcast, { exact: true })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Cómo se resuelve" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Comprobar" })).toHaveCount(0);
  await context.close();
});
