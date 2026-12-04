import { chromium, expect, test, type Page } from "@playwright/test";

/* VLSM calculator, route summary, cheat sheets, embeds and the course pages fix. */

function watchErrors(page: Page) {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  return errors;
}

const fact = (page: Page, label: string) => page.locator("dt", { hasText: new RegExp(`^${label}$`) }).locator("xpath=following-sibling::dd[1]");

test("VLSM calculator: the plan, free space, errors and a direct link", async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto("/tools/calculadora-vlsm?red=192.168.10.0/24&hosts=A%2010%2CB%2050%2CC%202%2CD%2025");
  await expect(page.locator("#vlsm-network")).toBeEditable();
  const rows = page.locator("table tbody tr");
  await expect(rows).toHaveCount(4);
  await expect(rows.nth(0)).toHaveText(/^B\s*50\s*192\.168\.10\.0\/26\s*255\.255\.255\.192\s*192\.168\.10\.1 – 192\.168\.10\.62\s*192\.168\.10\.63\s*62$/);
  await expect(rows.nth(3)).toHaveText(/^C\s*2\s*192\.168\.10\.112\/30/);
  await expect(page.getByText("Usadas 116 de 256 direcciones (45,3 %).")).toBeVisible();
  await expect(page.getByText(/se puede usar como 192\.168\.10\.116\/30, 192\.168\.10\.120\/29, 192\.168\.10\.128\/25\./)).toBeVisible();

  await page.locator("#vlsm-hosts").fill("Ventas 200\nAlmacén 100");
  await expect(page.getByText("No cabe: hacen falta 384 direcciones y la red /24 tiene 256.")).toBeVisible();
  await expect(page.getByText("Necesitarías como mínimo un /23.")).toBeVisible();
  await expect(page).toHaveURL(/hosts=Ventas/);

  await page.locator("#vlsm-hosts").fill("Ventas 50\nmuchos");
  await expect(page.locator("#vlsm-hosts-error")).toHaveText("La línea 2 («muchos») no es un número de hosts válido.");
  await expect(page.getByRole("link", { name: "Practica VLSM con el entrenador →" })).toHaveAttribute("href", "/tools/subnetting?tipo=vlsm");
  expect(errors).toEqual([]);
});

test("route summary: exact and inexact summaries, bit by bit", async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto("/tools/resumen-rutas");
  await expect(page.locator("#summary-input")).toBeEditable();
  await expect(fact(page, "Ruta resumida")).toHaveText("172.16.0.0/22");
  await expect(page.getByText(/^Resumen exacto/)).toBeVisible();

  await page.locator("#summary-input").fill("10.1.4.0/24\n10.1.6.0/24");
  await expect(fact(page, "Ruta resumida")).toHaveText("10.1.4.0/22");
  await expect(fact(page, "Bits en común")).toHaveText("22");
  await expect(page.getByText(/^Ojo: el resumen incluye 512 direcciones/)).toBeVisible();
  const gaps = page.locator("h3", { hasText: "Lo que el resumen incluye de más" }).locator("xpath=following-sibling::ul[1]/li");
  await expect(gaps).toHaveText(["10.1.5.0/24", "10.1.7.0/24"]);
  await expect(page.locator("table tbody tr")).toHaveCount(3);
  await expect(page).toHaveURL(/redes=10\.1\.4\.0/);
  expect(errors).toEqual([]);
});

test("cheat sheets: index, printable sheets, sitemap", async ({ page, request }) => {
  const errors = watchErrors(page);
  await page.goto("/tools/chuletas");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Chuletas de comandos");
  await page.getByRole("link", { name: "Comandos Cisco IOS básicos" }).click();
  await expect(page).toHaveURL(/\/tools\/chuletas\/cisco-ios$/);
  await expect(page.getByRole("heading", { level: 2, name: "VLAN y trunk (switch)" })).toBeVisible();
  await expect(page.getByText("show ip interface brief", { exact: true })).toBeVisible();
  await page.emulateMedia({ media: "print" });
  await expect(page.getByRole("button", { name: "Imprimir o guardar en PDF" })).toBeHidden();
  await expect(page.getByText(/^Chuleta de Syscall Tools · http/)).toBeVisible();
  const sitemap = await (await request.get("/sitemap.xml")).text();
  for (const path of ["/tools/chuletas", "/tools/chuletas/cisco-ios", "/tools/chuletas/redes-linux", "/tools/chuletas/redes-windows", "/tools/calculadora-vlsm", "/tools/resumen-rutas"]) {
    expect(sitemap, path).toContain(`${path}</loc>`);
  }
  expect(sitemap).not.toContain("/embed/");
  expect(errors).toEqual([]);
});

test("embeds: only /embed may be framed; the tool works inside an iframe and counts as embedded", async ({ request, baseURL }) => {
  const embed = await request.get("/embed/calculadora-subredes");
  expect(embed.headers()["x-frame-options"]).toBeUndefined();
  expect(embed.headers()["content-security-policy"]).toContain("frame-ancestors *");
  const normal = await request.get("/tools/calculadora-subredes");
  expect(normal.headers()["x-frame-options"]).toBe("DENY");
  expect(normal.headers()["content-security-policy"]).toContain("frame-ancestors 'none'");

  // A fake page on another origin can only frame localhost with Chrome's local-network check off
  // (real visitors are never on localhost). Same launch settings as the project otherwise.
  const launch = test.info().project.use.launchOptions ?? {};
  const browser = await chromium.launch({ ...launch, args: [...(launch.args ?? []), "--disable-features=LocalNetworkAccessChecks"] });
  const page = await browser.newPage();
  const events: Array<Record<string, unknown>> = [];
  await page.route("**/api/stats", async (route) => {
    events.push(JSON.parse(route.request().postData() ?? "{}"));
    await route.fulfill({ status: 204 });
  });
  // A teacher's blog on another origin that pastes the embed code.
  const blog = "http://blog.example/";
  await page.route(blog, (route) =>
    route.fulfill({ contentType: "text/html", body: `<h1>Blog de un profe</h1><iframe id="tool" src="${baseURL}/embed/calculadora-subredes" width="900" height="900"></iframe>` }),
  );
  await page.goto(blog);
  const frame = page.frameLocator("#tool");
  await expect(frame.locator("#calc-input")).toBeEditable();
  await frame.locator("#calc-input").fill("10.0.0.1/8");
  await expect(frame.locator("dt", { hasText: /^Red$/ }).locator("xpath=following-sibling::dd[1]")).toHaveText("10.0.0.0/8");
  await expect(frame.getByRole("link", { name: "Herramienta gratuita de Syscall Tools ↗" })).toHaveAttribute("href", /\/tools\/calculadora-subredes$/);
  await expect.poll(() => events.length).toBe(1);
  expect(events[0]).toEqual({ tool: "red", event: "use", item: "subredes", page: "insertada" });

  // The normal tool page, by contrast, is refused inside an iframe.
  await page.goto(blog);
  await page.evaluate((src) => {
    document.querySelector("#tool")?.setAttribute("src", src);
  }, `${baseURL}/tools/calculadora-subredes`);
  // X-Frame-Options: DENY / frame-ancestors 'none' make Chrome show its error page in the frame.
  await expect.poll(() => page.frames()[1]?.url()).toMatch(/^chrome-error:/);
  await expect(frame.locator("#calc-input")).toHaveCount(0);
  await browser.close();
});

test("each embeddable tool page offers copy-paste code with a visible link back", async ({ page }) => {
  await page.goto("/tools/calculadora-vlsm");
  const code = page.locator("#embed-code");
  await expect(code).toHaveValue(/^<iframe src="http[^"]+\/embed\/calculadora-vlsm" title="Calculadora VLSM · Syscall Tools" width="100%" height="820"/);
  await expect(code).toHaveValue(/<p><a href="http[^"]+\/tools\/calculadora-vlsm">Calculadora VLSM<\/a> · herramienta gratuita de Syscall Tools<\/p>$/);
  await page.goto("/tools/puertos");
  await expect(page.locator("#embed-code")).toHaveCount(0);
});

test("each tool page shares its own image, and the image exists", async ({ page, request }) => {
  for (const [path, key] of [
    ["/tools/calculadora-vlsm", "tool-calculadora-vlsm"],
    ["/tools/puertos/3389", "port-3389"],
    ["/tools/chuletas/cisco-ios", "sheet-cisco-ios"],
    ["/tools/navaja-suiza", "tool-navaja-suiza"],
  ]) {
    await page.goto(path);
    const image = await page.locator('meta[property="og:image"]').getAttribute("content");
    expect(image, path).toMatch(new RegExp(`/og/es/${key}$`));
    const response = await request.get(new URL(image!).pathname);
    expect(response.status(), key).toBe(200);
    expect(response.headers()["content-type"]).toBe("image/png");
  }
});
