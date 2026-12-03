import { expect, test } from "@playwright/test";

/** The private statistics panel. The test build has no Redis, so reading stays closed. */

test("statistics panel is private: not indexed, not in the sitemap, closed without configuration", async ({ page, request }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/tools/estadisticas");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Estadísticas de Syscall Tools");
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  await expect(page.getByRole("navigation", { name: "Navegación principal" }).getByRole("link", { name: /estad/i })).toHaveCount(0);

  await page.getByLabel("Contraseña de lectura (STATS_READ_TOKEN)").fill("cualquier-contraseña-larga");
  await page.getByRole("button", { name: "Ver estadísticas" }).click();
  await expect(page.locator("form").getByRole("alert")).toHaveText(
    "El contador no está configurado en este despliegue (faltan las variables de entorno).",
  );

  const sitemap = await (await request.get("/sitemap.xml")).text();
  expect(sitemap).not.toContain("estadisticas");
  const robots = await (await request.get("/robots.txt")).text();
  expect(robots).toContain("Disallow: /tools/estadisticas");
  expect(robots).toContain("Disallow: /api/");
  expect(errors).toEqual([]);
});

test("a token in the link is read and then removed from the address bar", async ({ page }) => {
  await page.goto("/tools/estadisticas#token=cualquier-contraseña-larga");
  await expect(page.locator("form").getByRole("alert")).toHaveText(/no está configurado/);
  expect(page.url()).not.toContain("token");
});
