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

for (const path of ["/", "/nexora", "/clases", "/recursos", "/en", "/esta-no-existe"]) {
  test(`no horizontal overflow on ${path}`, async ({ page }) => {
    await page.goto(path);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
  });
}
