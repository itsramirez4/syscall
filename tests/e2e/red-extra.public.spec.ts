import { expect, test, type Page } from "@playwright/test";

/* Port pages, IPv6 calculator, CIDR table, "what is my IP" and the usage counter. */

function watchErrors(page: Page) {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  return errors;
}

/** Captures the anonymous usage events instead of sending them. */
async function captureEvents(page: Page) {
  const events: Array<Record<string, unknown>> = [];
  await page.route("**/api/stats", async (route) => {
    if (route.request().method() === "POST") events.push(JSON.parse(route.request().postData() ?? "{}"));
    await route.fulfill({ status: 204 });
  });
  return events;
}

const fact = (page: Page, label: string) => page.locator("dt", { hasText: new RegExp(`^${label}$`) }).locator("xpath=following-sibling::dd[1]");

test("each port has its own indexable page; the rest of a range redirects", async ({ page, request }) => {
  const errors = watchErrors(page);
  await page.goto("/tools/puertos/3389");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Puerto 3389: RDP (Escritorio remoto)");
  await expect(page).toHaveTitle(/^Puerto 3389: RDP \(Escritorio remoto\)\. Qué es y si es peligroso$/);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", /\/tools\/puertos\/3389$/);
  await expect(fact(page, "Transporte")).toHaveText("TCP/UDP");
  await expect(page.getByText(/^Sí, si está abierto a Internet\./)).toBeVisible();
  await expect(page.getByText("ss -tlnp 'sport = :3389'", { exact: true })).toBeVisible();
  await expect(page.getByText("Test-NetConnection 192.168.1.10 -Port 3389", { exact: true })).toBeVisible();
  await expect(page.getByText("sudo nmap -sU -p 3389 192.168.1.10", { exact: true })).toBeVisible();
  await expect(page.getByRole("navigation", { name: "Puertos relacionados" }).getByRole("link").first()).toHaveAttribute("href", /^\/tools\/puertos\/\d+$/);

  await page.goto("/tools/puertos/22");
  await expect(page.getByText(/^No por sí mismo:/)).toBeVisible();
  await expect(page.getByText(/nmap -sU/)).toHaveCount(0);

  await page.goto("/tools/puertos/20");
  await expect(page).toHaveURL(/\/tools\/puertos\/21$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Puertos 20 y 21: FTP");
  await expect(page.getByText("Este servicio usa los puertos 20 y 21. Los ejemplos usan el 21: cámbialo para comprobar los demás.")).toBeVisible();
  expect((await request.get("/tools/puertos/4", { maxRedirects: 0 })).status()).toBe(404);
  expect((await request.get("/tools/puertos/abc", { maxRedirects: 0 })).status()).toBe(404);

  await page.goto("/tools/puertos?puerto=445");
  await page.getByRole("link", { name: "445", exact: true }).click();
  await expect(page).toHaveURL(/\/tools\/puertos\/445$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Puerto 445: SMB");

  const sitemap = await (await request.get("/sitemap.xml")).text();
  for (const path of ["/tools/puertos/3389", "/tools/puertos/21", "/tools/puertos/139", "/tools/calculadora-ipv6", "/tools/tabla-cidr", "/tools/mi-ip"]) {
    expect(sitemap, path).toContain(`${path}</loc>`);
  }
  expect(sitemap).not.toContain("/tools/puertos/20</loc>");
  expect(errors).toEqual([]);
});

test("IPv6 calculator: network, range, type, EUI-64 and errors, with a direct link", async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto("/tools/calculadora-ipv6?ipv6=2001:DB8:ACAD:10::1/62");
  await expect(page.locator("#ipv6-input")).toBeEditable();
  await expect(fact(page, "Red")).toHaveText("2001:db8:acad:10::/62");
  await expect(fact(page, "Última dirección")).toHaveText("2001:db8:acad:13:ffff:ffff:ffff:ffff");
  await expect(fact(page, "Redes /64 que caben")).toHaveText("2² = 4");
  await expect(fact(page, "Tipo de dirección")).toHaveText("Documentación (para ejemplos) · 2001:db8::/32");

  await page.locator("#ipv6-input").fill("fe80::21a:2bff:fe3c:4d5e%eth0/64");
  await expect(fact(page, "Tipo de dirección")).toHaveText("Enlace local (link-local) · fe80::/10");
  await expect(page.getByRole("link", { name: "00:1a:2b:3c:4d:5e" })).toHaveAttribute("href", "/tools/fabricante-mac?mac=00:1a:2b:3c:4d:5e");
  await expect(page.getByText(/^«%eth0» es la zona/)).toBeVisible();
  await expect(page).toHaveURL(/ipv6=fe80/);

  await page.locator("#ipv6-input").fill("1::2::3");
  await expect(page.locator("#ipv6-error")).toHaveText(/No es una dirección IPv6 válida/);
  await expect(page.locator("#ipv6-input")).toHaveAttribute("aria-invalid", "true");
  expect(errors).toEqual([]);
});

test("CIDR table: /8 to /32, right values, and a clean printout", async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto("/tools/tabla-cidr");
  const rows = page.locator("table tbody tr");
  await expect(rows).toHaveCount(25);
  await expect(rows.filter({ hasText: "/26" })).toHaveText(/\/26\s*255\.255\.255\.192\s*0\.0\.0\.63\s*64 en el 4\.º octeto\s*64\s*62/);
  await expect(rows.filter({ hasText: "/31" })).toContainText("2 (punto a punto)");
  await page.emulateMedia({ media: "print" });
  await expect(page.locator("header[data-print='hide']")).toBeHidden();
  await expect(page.getByRole("button", { name: "Imprimir o guardar en PDF" })).toBeHidden();
  await expect(page.getByText(/^Tabla CIDR de Syscall Tools · http/)).toBeVisible();
  await expect(rows.first()).toBeVisible();
  expect(errors).toEqual([]);
});

test("what is my IP: the API echoes only valid addresses, the page shows and links it", async ({ page, request }) => {
  const errors = watchErrors(page);
  const answer = await request.get("/api/mi-ip", { headers: { "x-real-ip": "203.0.113.7" } });
  expect(answer.headers()["cache-control"]).toContain("no-store");
  expect(await answer.json()).toEqual({ ip: "203.0.113.7", version: 4 });
  expect(await (await request.get("/api/mi-ip", { headers: { "x-real-ip": "<b>x</b>", "x-forwarded-for": "nope" } })).json()).toEqual({ ip: null });

  await page.route("**/api/mi-ip", (route) => route.fulfill({ json: { ip: "2001:db8::1", version: 6 } }));
  await page.goto("/tools/mi-ip");
  await expect(page.getByRole("status").filter({ hasText: "2001:db8::1" })).toBeVisible();
  await expect(page.getByText("IPv6", { exact: true })).toBeVisible();
  await expect(page.getByRole("link", { name: "Analizarla en la calculadora →" })).toHaveAttribute("href", "/tools/calculadora-ipv6?ipv6=2001%3Adb8%3A%3A1");
  expect(errors).toEqual([]);
});

test("usage counter: one anonymous event per tool and visit, tagged with the page", async ({ page }) => {
  const events = await captureEvents(page);
  await page.goto("/tools/calculadora-subredes");
  await expect(page.locator("#calc-input")).toBeEditable();
  await page.waitForTimeout(300);
  expect(events).toEqual([]); // just looking at the example is not a use
  await page.locator("#calc-input").fill("10.0.0.1/8");
  await page.locator("#calc-input").fill("10.0.0.1/9");
  await expect.poll(() => events.length).toBe(1);
  expect(events[0]).toEqual({ tool: "red", event: "use", item: "subredes", page: "propia" });

  await page.goto("/tools/navaja-suiza?mac=00-00-0c-07-ac-01");
  await expect.poll(() => events.length).toBe(2);
  expect(events[1]).toEqual({ tool: "red", event: "use", item: "mac", page: "navaja" });

  await page.goto("/tools/tabla-cidr");
  await expect.poll(() => events.length).toBe(3);
  expect(events[2]).toEqual({ tool: "red", event: "use", item: "cidr", page: "propia" });

  await page.goto("/tools/puertos/22");
  await expect.poll(() => events.length).toBe(4);
  expect(events[3]).toEqual({ tool: "red", event: "use", item: "ficha", page: "propia" });
  await page.waitForTimeout(300);
  expect(events).toHaveLength(4);
});
