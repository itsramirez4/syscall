import { expect, test } from "@playwright/test";

/** Preview build on a phone (Pixel 7): the explorer must be usable and not overflow the page. */

const STORY = "/nexora/primer-computador#explorador";

test("explorer works on mobile by tapping", async ({ page }) => {
  await page.goto(STORY);
  const summary = page.getByText(/máquinas cumplen todos los criterios seleccionados/);
  await expect(summary).toHaveText("1 de 5 máquinas cumplen todos los criterios seleccionados");
  for (const name of ["Programable", "Propósito general", "Programa almacenado"]) {
    await page.getByRole("checkbox", { name }).tap();
  }
  await expect(summary).toHaveText("4 de 5 máquinas cumplen todos los criterios seleccionados");
});

test("explorer page does not overflow horizontally; the table scrolls inside its own region", async ({ page }) => {
  await page.goto(STORY);
  const pageOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(pageOverflow).toBeLessThanOrEqual(0);

  const region = page.getByRole("region", { name: /Comparativa de máquinas/ });
  await expect(region).toHaveAttribute("tabindex", "0");
  const scrolls = await region.evaluate((element) => element.scrollWidth > element.clientWidth);
  expect(scrolls).toBe(true);
});

test("without JavaScript on mobile the full table is still available", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 412, height: 839 } });
  const page = await context.newPage();
  await page.goto(STORY);
  await expect(page.locator("#explorador").getByRole("checkbox")).toHaveCount(0);
  await expect(page.getByRole("table", { name: /Comparativa de máquinas/ }).locator("tbody tr")).toHaveCount(5);
  await context.close();
});
