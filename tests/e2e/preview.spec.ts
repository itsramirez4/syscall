import { expect, test, type Page } from "@playwright/test";
import { allEditorialNotes, pilotExplorer } from "./editorial";

/** Runs against the preview build, where drafts are visible with a banner + noindex. */

const STORY = "/nexora/primer-computador";

function collectErrors(page: Page) {
  const errors: string[] = [];
  page.on("console", (message) => {
    if (message.type() === "error" || /hydrat/i.test(message.text())) errors.push(message.text());
  });
  page.on("pageerror", (error) => errors.push(error.message));
  return errors;
}

test("explorer: checkboxes appear after hydration without console or hydration errors", async ({ page }) => {
  const errors = collectErrors(page);
  await page.goto(STORY);
  await expect(page.getByRole("checkbox")).toHaveCount(4);
  await expect(page.getByRole("checkbox", { name: "Electrónico" })).toBeChecked();
  await expect(page.getByText("1 de 5 máquinas cumplen todos los criterios seleccionados")).toBeVisible();
  // With JavaScript the no-script notice is not shown.
  await expect(page.getByText(/Para elegir criterios hace falta JavaScript/)).toBeHidden();
  expect(errors).toEqual([]);
});

test("explorer: without JavaScript there are no controls, but criteria and every verdict are shown", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto(STORY);
  const explorer = page.locator("#explorador");
  const block = pilotExplorer();

  await expect(explorer.locator("input, button, select")).toHaveCount(0);
  await expect(explorer.getByRole("checkbox")).toHaveCount(0);

  for (const criterion of block.criteria) {
    await expect(explorer.getByText(criterion.label, { exact: true }).first()).toBeVisible();
    await expect(explorer.getByText(criterion.description)).toBeVisible();
  }
  await expect(explorer.getByText("Exigiendo los 4 criterios a la vez, 1 de 5 máquinas los cumplen todos.")).toBeVisible();
  const notice = explorer.getByText(/Para elegir criterios hace falta JavaScript/);
  await expect(notice).toBeVisible();
  await expect(notice).toHaveCount(1);

  // The notice must come before the intro (which invites toggling criteria) and the criteria list.
  const order = await explorer.evaluate((root, intro) => {
    const text = root.textContent ?? "";
    return {
      notice: text.indexOf("Para elegir criterios hace falta JavaScript"),
      intro: text.indexOf(intro),
      criteria: text.indexOf("Criterios de la definición"),
    };
  }, block.intro!.slice(0, 40));
  expect(order.notice).toBeGreaterThanOrEqual(0);
  expect(order.intro).toBeGreaterThan(order.notice);
  expect(order.criteria).toBeGreaterThan(order.notice);

  // The table lists every criterion and verdict, matching the content file.
  const labels = { yes: "Cumple", partial: "Con matices", no: "No cumple" } as const;
  const table = explorer.getByRole("table", { name: /Comparativa de máquinas/ });
  await expect(table.locator("tbody tr")).toHaveCount(block.machines.length);
  for (const [rowIndex, machine] of block.machines.entries()) {
    const cells = table.locator("tbody tr").nth(rowIndex).locator("td");
    await expect(cells).toHaveCount(block.criteria.length);
    for (const [cellIndex, criterion] of block.criteria.entries()) {
      await expect(cells.nth(cellIndex)).toHaveText(new RegExp(`${labels[machine.meets[criterion.id]]}$`));
    }
  }
  await context.close();
});

test("editorial notes are visible in preview, labelled as internal", async ({ page }) => {
  await page.goto(STORY);
  const sources = page.getByRole("region", { name: "Fuentes y bibliografía" });
  const notes = allEditorialNotes();
  expect(notes.length).toBeGreaterThan(0);
  for (const note of [
    "Pendiente de consulta para verificar fechas y descripciones.",
    "Pendiente de verificar capítulos y páginas concretas.",
    "Pendiente de fijar la edición consultada.",
  ]) {
    await expect(sources.getByText(note)).toBeVisible();
  }
  await expect(sources.getByText("Nota editorial (solo vista previa):")).toHaveCount(3);
});

test("pilot story renders as a marked draft", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));

  await page.goto("/nexora/primer-computador");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("¿Cuál fue el primer computador?");
  await expect(page.getByRole("note")).toContainText("Vista previa editorial");
  await expect(page.locator('meta[name="robots"]').first()).toHaveAttribute("content", /noindex/);
  await expect(page.getByText(/Un proyecto de Syscall/).first()).toBeVisible();
  expect(errors).toEqual([]);
});

test("chapter index navigates without depending on scroll", async ({ page }) => {
  await page.goto("/nexora/primer-computador");
  const chapters = page.getByRole("navigation", { name: "Capítulos" });
  await chapters.getByRole("link", { name: /Elige tu definición/ }).last().click();
  await expect(page).toHaveURL(/#explorador$/);
  await expect(page.getByRole("heading", { name: "Elige tu definición" })).toBeInViewport();
});

test("definition explorer reacts to the selected criteria", async ({ page }) => {
  await page.goto("/nexora/primer-computador");
  const summary = page.getByText(/máquinas cumplen todos los criterios/);
  await expect(summary).toHaveText("1 de 5 máquinas cumplen todos los criterios seleccionados");

  for (const name of ["Programable", "Propósito general", "Programa almacenado"]) {
    await page.getByRole("checkbox", { name }).uncheck();
  }
  await expect(summary).toHaveText("4 de 5 máquinas cumplen todos los criterios seleccionados");

  await page.getByRole("checkbox", { name: "Electrónico" }).uncheck();
  await expect(page.getByText("Selecciona al menos un criterio para comparar.")).toBeVisible();

  // Static alternative is always available.
  await expect(page.getByRole("table", { name: /Comparativa de máquinas/ })).toBeVisible();
});

test("story lists its sources and references link to them", async ({ page }) => {
  await page.goto("/nexora/primer-computador");
  const sources = page.getByRole("region", { name: "Fuentes y bibliografía" });
  await expect(sources.getByRole("listitem")).toHaveCount(7);
  await page.locator('a[href="#fuente-grier-2005"]').first().click();
  await expect(page.locator("#fuente-grier-2005")).toBeInViewport();
});

test("story content stays readable with reduced motion", async ({ browser }) => {
  const context = await browser.newContext({ reducedMotion: "reduce" });
  const page = await context.newPage();
  await page.goto("/nexora/primer-computador");
  const lastMilestone = page.getByRole("heading", { name: /Manchester Baby —/ });
  await lastMilestone.scrollIntoViewIfNeeded();
  await expect(lastMilestone).toBeVisible();
  const opacity = await page.locator(".reveal").last().evaluate((element) => getComputedStyle(element).opacity);
  expect(opacity).toBe("1");
  await context.close();
});

test("language switch on an untranslated story falls back to the section", async ({ page }) => {
  await page.goto("/nexora/primer-computador");
  await page.getByRole("navigation", { name: "Cambiar idioma" }).getByRole("link", { name: /EN/ }).click();
  await expect(page).toHaveURL(/\/en\/nexora$/);
  expect((await page.request.get("/en/nexora/primer-computador")).status()).toBe(404);
});

test("draft appears in the preview catalog with its status", async ({ page }) => {
  await page.goto("/nexora");
  const card = page.getByRole("link", { name: /¿Cuál fue el primer computador\?/ });
  await expect(card).toContainText("Borrador");
  await card.click();
  await expect(page).toHaveURL(/\/nexora\/primer-computador$/);
});

test("course and lesson navigation", async ({ page }) => {
  await page.goto("/clases/redes");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Fundamentos de redes");
  await page.getByRole("link", { name: "Empezar el curso" }).click();
  await expect(page).toHaveURL(/\/clases\/redes\/que-es-una-red$/);
  await expect(page.getByText("Lección 1 de 2")).toBeVisible();

  await page.getByRole("link", { name: /Lección siguiente/ }).click();
  await expect(page).toHaveURL(/\/clases\/redes\/modelo-osi$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("El modelo OSI");
  await expect(page.getByRole("link", { name: /Lección siguiente/ })).toHaveCount(0);

  await page.getByRole("link", { name: /Lección anterior/ }).click();
  await expect(page).toHaveURL(/que-es-una-red$/);
  expect((await page.request.get("/clases/redes/no-existe")).status()).toBe(404);
});

test("preview builds block crawlers", async ({ request }) => {
  const robots = await (await request.get("/robots.txt")).text();
  expect(robots).toContain("Disallow: /");
  const sitemap = await (await request.get("/sitemap.xml")).text();
  expect(sitemap).not.toContain("primer-computador");
});
