import { expect, test, type Page } from "@playwright/test";

/** Network toolkit (/tools/navaja-suiza), as people use it. */

const ready = (page: Page) => expect(page.locator("#calc-input")).toBeEditable();
const fact = (page: Page, section: string, label: string) =>
  page.locator(`#${section} dt`, { hasText: new RegExp(`^${label}$`) }).locator("xpath=following-sibling::dd[1]");

function watchErrors(page: Page) {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  return errors;
}

test("without JavaScript: a worked example and the full ports list, indexable", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto("/tools/navaja-suiza");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Navaja suiza de red");
  await expect(fact(page, "subredes", "Red")).toHaveText("192.168.1.0/24");
  await expect(fact(page, "subredes", "Hosts útiles")).toHaveText("254");
  await expect(page.locator("#puertos tbody tr")).toHaveCount(66);
  await expect(page.locator("#puertos tbody tr", { hasText: "RDP (Escritorio remoto)" })).toContainText("3389");
  await context.close();
});

test("subnet calculator: results, special cases, errors, splitting and a shareable link", async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto("/tools/navaja-suiza?ip=172.20.77.9/19");
  await ready(page);
  const input = page.locator("#calc-input");
  await expect(input).toHaveValue("172.20.77.9/19");
  await expect(fact(page, "subredes", "Red")).toHaveText("172.20.64.0/19");
  await expect(fact(page, "subredes", "Broadcast")).toHaveText("172.20.95.255");
  await expect(fact(page, "subredes", "Rango de hosts")).toHaveText("172.20.64.1 – 172.20.95.254");
  await expect(fact(page, "subredes", "Hosts útiles")).toHaveText("8190");
  await expect(fact(page, "subredes", "Wildcard")).toHaveText("0.0.31.255");
  await expect(fact(page, "subredes", "Tipo de dirección")).toHaveText("Privada · 172.16.0.0/12 (RFC 1918)");

  await input.fill("10.0.0.0 255.255.255.254");
  await expect(fact(page, "subredes", "Hosts útiles")).toHaveText("2");
  await expect(fact(page, "subredes", "Broadcast")).toHaveText("No aplica");
  await expect(page.getByText(/enlace punto a punto \(RFC 3021\)/)).toBeVisible();
  await expect(page).toHaveURL(/\?ip=10\.0\.0\.0\+255\.255\.255\.254$/);

  await input.fill("192.168.1.255/24");
  await expect(page.getByText(/es el broadcast de la red/)).toBeVisible();
  await input.fill("100.64.1.1/10");
  await expect(fact(page, "subredes", "Tipo de dirección")).toHaveText("Compartida (CGNAT) · 100.64.0.0/10 (RFC 6598)");

  for (const [text, message] of [
    ["1.2.3.4/33", "El prefijo debe ir de /0 a /32."],
    ["1.2.3.4/", "El prefijo debe ir de /0 a /32."],
    ["1.2.3.4 255.0.255.0", /La máscara no es válida/],
    ["300.1.1.1/8", /La dirección IP no es válida/],
  ] as const) {
    await input.fill(text);
    await expect(page.locator("#calc-error")).toHaveText(message);
    await expect(input).toHaveAttribute("aria-invalid", "true");
  }

  await input.fill("192.168.10.0/24");
  await page.locator("#subredes").getByRole("combobox", { name: "Dividir en subredes" }).selectOption("26");
  await expect(page.getByText("4 subredes /26, con 62 hosts útiles cada una.")).toBeVisible();
  const rows = page.locator("#subredes table").last().locator("tbody tr");
  await expect(rows).toHaveCount(4);
  await expect(rows.nth(3)).toContainText("192.168.10.192/26");
  await input.fill("10.0.0.0/8");
  await page.locator("#subredes").getByRole("combobox", { name: "Dividir en subredes" }).selectOption("24");
  await expect(page.getByText(/65\.536 subredes \/24.* Se muestran las 256 primeras\./)).toBeVisible();
  expect(errors).toEqual([]);
});

test("MAC lookup: vendor from the IEEE data, flags, notations and private MACs", async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto("/tools/navaja-suiza?mac=b827.eb12.3456");
  await ready(page);
  await expect(fact(page, "mac", "Fabricante")).toHaveText(/Raspberry Pi/);
  await expect(fact(page, "mac", "Con dos puntos")).toHaveText("B8:27:EB:12:34:56");
  await expect(fact(page, "mac", "Formato Cisco")).toHaveText("b827.eb12.3456");
  await expect(fact(page, "mac", "Tipo")).toHaveText("Unicast (un único equipo)");
  await expect(fact(page, "mac", "Administración")).toHaveText("Global (asignada por el fabricante)");

  const input = page.locator("#mac-input");
  await input.fill("00-00-0c-07-ac-01");
  await expect(fact(page, "mac", "Fabricante")).toHaveText("Cisco Systems, Inc");
  await input.fill("DA:A1:19:00:00:01");
  await expect(fact(page, "mac", "Administración")).toHaveText("Local (asignada por software)");
  await expect(page.getByText(/dirección MAC privada/)).toBeVisible();
  await expect(fact(page, "mac", "Fabricante")).toHaveText("Sin fabricante: es una MAC administrada localmente (ver abajo).");
  await input.fill("01:00:5E:00:00:FB");
  await expect(fact(page, "mac", "Tipo")).toHaveText("Multicast (un grupo)");
  await expect(fact(page, "mac", "Fabricante")).toHaveText(/No aplica: es una dirección de grupo/);
  // A registered-looking prefix with nobody behind it.
  await input.fill("00:00:00:00:00:01");
  await expect(fact(page, "mac", "Fabricante")).not.toHaveText("Buscando…");
  await input.fill("00:1A:2B:3C:4D");
  await expect(page.locator("#mac-error")).toHaveText(/No es una MAC válida/);
  expect(errors).toEqual([]);
});

test("ports: search by number, name and category; ranges for unlisted ports", async ({ page }) => {
  await page.goto("/tools/navaja-suiza");
  await ready(page);
  const search = page.getByLabel("Buscar por número, nombre o uso");
  const rows = page.locator("#puertos tbody tr");
  await search.fill("3389");
  await expect(rows).toHaveCount(1);
  await expect(rows.first()).toContainText("RDP (Escritorio remoto)");
  await expect(rows.first()).toContainText("Precaución");
  await search.fill("50000");
  await expect(rows).toHaveCount(0);
  await expect(page.locator("#puertos [role=status]")).toHaveText(/rango dinámico o efímero.*No es de los puertos de esta lista\./);
  await search.fill("correo");
  expect(await rows.count()).toBeGreaterThan(4);
  await search.fill("");
  await page.getByLabel("Categoría").selectOption({ label: "Bases de datos" });
  await expect(rows.filter({ hasText: "PostgreSQL" })).toHaveCount(1);
  await expect(rows.filter({ hasText: "SSH" })).toHaveCount(0);
});

test("converters: any base updates the others; IPs in every notation", async ({ page }) => {
  await page.goto("/tools/navaja-suiza#conversores");
  await ready(page);
  await page.getByLabel("Hexadecimal", { exact: true }).fill("0xFF");
  await expect(page.getByLabel("Decimal", { exact: true })).toHaveValue("255");
  await expect(page.getByLabel("Binario", { exact: true })).toHaveValue("11111111");
  await expect(page.getByLabel("Octal", { exact: true })).toHaveValue("377");
  await page.getByLabel("Binario", { exact: true }).fill("102");
  await expect(page.getByText("Solo ceros y unos.")).toBeVisible();
  await page.getByLabel("Decimal", { exact: true }).fill("340282366920938463463374607431768211455");
  await expect(page.getByLabel("Hexadecimal", { exact: true })).toHaveValue("F".repeat(32));

  const ip = page.getByLabel("Dirección IPv4 en cualquier notación");
  await ip.fill("3232235786");
  await expect(fact(page, "conversores", "Decimal con puntos")).toHaveText("192.168.1.10");
  await expect(fact(page, "conversores", "Hexadecimal")).toHaveText("0xC0A8010A");
  await ip.fill("0x0A000001");
  await expect(fact(page, "conversores", "Decimal con puntos")).toHaveText("10.0.0.1");
  await ip.fill("1.2.3");
  await expect(page.locator("#any-ip-error")).toHaveText(/No es una dirección IPv4 válida/);
});

test("navaja suiza is in the catalog, the sitemap and the home page", async ({ page, request }) => {
  await page.goto("/tools");
  await expect(page.getByRole("link", { name: "Navaja suiza de red" })).toHaveAttribute("href", "/tools/navaja-suiza");
  const sitemap = await (await request.get("/sitemap.xml")).text();
  expect(sitemap).toContain("/tools/navaja-suiza");
  expect((await request.get("/oui/B82.json")).status()).toBe(200);
});

const ownPages = [
  { path: "/tools/calculadora-subredes", h1: "Calculadora de subredes IPv4", title: /^Calculadora de subredes IPv4/ },
  { path: "/tools/calculadora-ipv6", h1: "Calculadora IPv6", title: /^Calculadora IPv6/ },
  { path: "/tools/fabricante-mac", h1: "Buscar el fabricante de una MAC", title: /^Buscar el fabricante de una MAC/ },
  { path: "/tools/puertos", h1: "Puertos TCP y UDP explicados", title: /^Lista de puertos TCP y UDP/ },
  { path: "/tools/conversor-binario", h1: "Conversor binario, decimal y hexadecimal", title: /^Conversor binario, decimal y hexadecimal/ },
];

test("each tool has its own indexable page, linked from the navaja, the others and the sitemap", async ({ page, request }) => {
  const errors = watchErrors(page);
  const sitemap = await (await request.get("/sitemap.xml")).text();
  for (const own of ownPages) {
    await page.goto(own.path);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(own.h1);
    await expect(page).toHaveTitle(own.title);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", new RegExp(`${own.path}$`));
    await expect(page.locator('meta[name="robots"][content*="noindex"]')).toHaveCount(0);
    await expect(page.getByRole("heading", { level: 2, name: "Preguntas frecuentes" })).toBeVisible();
    const more = page.getByRole("navigation", { name: "Más herramientas de red" });
    await expect(more.getByRole("link")).toHaveCount(11);
    await expect(more.getByRole("link", { name: own.h1 })).toHaveCount(0);
    await expect(page.getByRole("navigation", { name: /breadcrumb|migas|ruta/i }).getByRole("link", { name: "Navaja suiza de red" })).toHaveAttribute(
      "href",
      "/tools/navaja-suiza",
    );
    expect(sitemap).toContain(own.path);
  }
  expect((await request.get("/en/tools/puertos")).status()).toBe(404);

  await page.goto("/tools/navaja-suiza");
  const ownLinks = page.getByRole("link", { name: "Abrir en su propia página →" });
  await expect(ownLinks).toHaveCount(5);
  for (const [index, own] of ownPages.entries()) await expect(ownLinks.nth(index)).toHaveAttribute("href", own.path);
  expect(errors).toEqual([]);
});

test("the tools work on their own pages, with the same direct links", async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto("/tools/calculadora-subredes?ip=10.0.5.3%20255.255.252.0");
  await ready(page);
  await expect(page.locator("dt", { hasText: /^Red$/ }).locator("xpath=following-sibling::dd[1]")).toHaveText("10.0.4.0/22");

  await page.goto("/tools/fabricante-mac?mac=00-00-0c-07-ac-01");
  await expect(page.locator("dt", { hasText: /^Fabricante$/ }).locator("xpath=following-sibling::dd[1]")).toHaveText("Cisco Systems, Inc");

  await page.goto("/tools/puertos?puerto=3389");
  await expect(page.locator("tbody tr")).toHaveCount(1);
  await expect(page.locator("tbody tr")).toContainText("RDP");

  await page.goto("/tools/conversor-binario");
  await expect(page.getByLabel("Binario", { exact: true })).toBeEditable();
  await page.getByLabel("Decimal", { exact: true }).fill("255");
  await expect(page.getByLabel("Binario", { exact: true })).toHaveValue("11111111");
  await expect(page.getByLabel("Hexadecimal", { exact: true })).toHaveValue("FF");
  expect(errors).toEqual([]);
});
