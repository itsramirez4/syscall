import { expect, test } from "@playwright/test";

test("mobile menu opens, closes with Escape and navigates", async ({ page }) => {
  await page.goto("/");
  const toggle = page.getByRole("button", { name: "Abrir menú" });
  const nav = page.getByRole("navigation", { name: "Navegación principal" });

  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await expect(nav.getByRole("link", { name: "Clases" })).toBeHidden();

  await toggle.click();
  await expect(page.getByRole("button", { name: "Cerrar menú" })).toHaveAttribute("aria-expanded", "true");
  await expect(nav.getByRole("link", { name: "Clases" })).toBeVisible();

  await page.keyboard.press("Escape");
  await expect(nav.getByRole("link", { name: "Clases" })).toBeHidden();
  await expect(page.getByRole("button", { name: "Abrir menú" })).toBeFocused();

  await page.getByRole("button", { name: "Abrir menú" }).click();
  await nav.getByRole("link", { name: "Clases" }).click();
  await expect(page).toHaveURL(/\/clases$/);
  await expect(nav.getByRole("link", { name: "Recursos" })).toBeHidden();
});

for (const path of ["/", "/nexora", "/clases", "/recursos", "/tools", "/tools/subnetting", "/tools/navaja-suiza", "/tools/calculadora-subredes", "/tools/fabricante-mac", "/tools/puertos", "/tools/conversor-binario", "/tools/calculadora-ipv6", "/tools/tabla-cidr", "/tools/mi-ip", "/tools/puertos/3389", "/tools/calculadora-vlsm", "/tools/resumen-rutas", "/tools/chuletas", "/tools/chuletas/cisco-ios", "/embed/calculadora-vlsm", "/tools/preguntas", "/tools/preguntas/switching-vlan", "/en", "/esta-no-existe"]) {
  test(`no horizontal overflow on ${path}`, async ({ page }) => {
    await page.goto(path);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
  });
}

/**
 * Every published story, in every language, at phone widths. Interactive
 * blocks hold wide tables in their own scroll regions; anything absolutely
 * positioned inside them (such as .visually-hidden labels) must not widen the
 * page. Story URLs come from the sitemap, so new stories are covered too.
 */
test("no published story overflows horizontally on a phone", async ({ page, request }) => {
  const sitemap = await (await request.get("/sitemap.xml")).text();
  const stories = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)]
    .map((match) => new URL(match[1]).pathname)
    .filter((path) => /\/nexora\/[^/]+$/.test(path));
  expect(stories.length).toBeGreaterThan(0);

  const overflowing: string[] = [];
  for (const width of [412, 320]) {
    await page.setViewportSize({ width, height: 900 });
    for (const path of stories) {
      await page.goto(path);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      if (overflow > 0) overflowing.push(`${path} @${width}px: ${overflow}px`);
    }
  }
  expect(overflowing).toEqual([]);
});
