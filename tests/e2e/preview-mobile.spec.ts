import { expect, test } from "@playwright/test";

/** Preview build on a phone (Pixel 7): the explorer must be usable and not overflow the page. */

const STORY = "/nexora/primer-computador#explorador";

test("explorer works on mobile by tapping", async ({ page }) => {
  await page.goto(STORY);
  const summary = page.getByText(/candidatos cumplen todos los criterios seleccionados/);
  await expect(summary).toHaveText("1 de 5 candidatos cumplen todos los criterios seleccionados");
  for (const name of ["Programable", "Propósito general", "Programa almacenado"]) {
    await page.getByRole("checkbox", { name }).tap();
  }
  await expect(summary).toHaveText("4 de 5 candidatos cumplen todos los criterios seleccionados");
});

test("explorer page does not overflow horizontally; the table scrolls inside its own region", async ({ page }) => {
  await page.goto(STORY);
  const pageOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(pageOverflow).toBeLessThanOrEqual(0);

  const region = page.getByRole("region", { name: /Comparativa de candidatos/ });
  await expect(region).toHaveAttribute("tabindex", "0");
  const scrolls = await region.evaluate((element) => element.scrollWidth > element.clientWidth);
  expect(scrolls).toBe(true);
});

test("without JavaScript on mobile the full table is still available", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 412, height: 839 } });
  const page = await context.newPage();
  await page.goto(STORY);
  await expect(page.locator("#explorador").getByRole("checkbox")).toHaveCount(0);
  await expect(page.getByRole("table", { name: /Comparativa de candidatos/ }).locator("tbody tr")).toHaveCount(5);
  await context.close();
});

test("bits block fits a phone screen and works by tapping", async ({ page }) => {
  await page.goto("/nexora/por-que-binario#contar-con-dos");
  const block = page.locator("#contar-con-dos");
  await block.getByRole("button", { name: "Bit de valor 128", exact: true }).tap();
  await expect(block.getByText(/^En decimal:/)).toHaveText("En decimal: 128 + 32 + 8 + 2 = 170");
  const pageOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(pageOverflow).toBeLessThanOrEqual(0);
});

test("key exchange stacks on a phone without overflowing", async ({ page }) => {
  await page.goto("/nexora/clave-publica#un-secreto-a-la-vista");
  await expect(page.getByRole("slider", { name: /Número secreto de Bruno/ })).toBeVisible();
  const pageOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(pageOverflow).toBeLessThanOrEqual(0);
});

test("turing machine fits a phone screen and works by tapping", async ({ page }) => {
  await page.goto("/nexora/problemas-imposibles#una-maquina-de-papel");
  const block = page.locator("#una-maquina-de-papel");
  await block.getByRole("button", { name: "Un paso" }).tap();
  await expect(block.getByText("Paso 1 · estado «derecha»")).toBeVisible();
  const pageOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(pageOverflow).toBeLessThanOrEqual(0);
});

test("float bits fit a phone screen and work by tapping", async ({ page }) => {
  await page.goto("/nexora/coma-flotante#coma-flotante");
  const block = page.locator("#coma-flotante");
  await block.getByRole("button", { name: "0,5", exact: true }).tap();
  await expect(block.getByText("Se guarda exactamente, sin error.")).toBeVisible();
  const pageOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(pageOverflow).toBeLessThanOrEqual(0);
});

test("huffman fits a phone screen and works by tapping", async ({ page }) => {
  await page.goto("/nexora/cuanto-pesa-un-mensaje#comprime-tu-mensaje");
  const block = page.locator("#comprime-tu-mensaje");
  await block.getByRole("button", { name: "tres tristes tigres tragaban trigo en un trigal" }).tap();
  await expect(block.getByRole("list", { name: "Tamaño del mensaje según cómo se codifique" }).getByRole("listitem").filter({ hasText: "Código de Huffman" })).toContainText("164 bits");
  const pageOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(pageOverflow).toBeLessThanOrEqual(0);
});

test("scheduler: the chart scrolls inside its region on a phone and works by tapping", async ({ page }) => {
  await page.goto("/nexora/llamadas-al-sistema#comparte-la-cpu");
  const block = page.locator("#comparte-la-cpu");
  await block.getByRole("button", { name: "Desde el principio" }).tap();
  await expect(block.getByText("Tick 1 de 24")).toBeVisible();
  const pageOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(pageOverflow).toBeLessThanOrEqual(0);
});
