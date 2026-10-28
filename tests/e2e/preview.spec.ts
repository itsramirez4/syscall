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
  await expect(page.getByText("1 de 5 candidatos cumplen todos los criterios seleccionados")).toBeVisible();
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
  await expect(explorer.getByText("Exigiendo los 4 criterios a la vez, 1 de 5 candidatos los cumplen todos.")).toBeVisible();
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
  const table = explorer.getByRole("table", { name: /Comparativa de candidatos/ });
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
    "Pendiente de verificar capítulos y páginas concretas.",
    "Edición fijada en la 2.ª (Westview, 2004). Páginas sin comprobar con el libro en mano.",
  ]) {
    await expect(sources.getByText(note)).toBeVisible();
  }
  await expect(sources.getByText("Nota editorial (solo vista previa):")).toHaveCount(2);
});

test("draft course renders as a marked draft", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));

  await page.goto("/clases/redes");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Fundamentos de redes");
  await expect(page.getByRole("note")).toContainText("Vista previa editorial");
  await expect(page.locator('meta[name="robots"]').first()).toHaveAttribute("content", /noindex/);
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
  const summary = page.getByText(/candidatos cumplen todos los criterios/);
  await expect(summary).toHaveText("1 de 5 candidatos cumplen todos los criterios seleccionados");

  for (const name of ["Programable", "Propósito general", "Programa almacenado"]) {
    await page.getByRole("checkbox", { name }).uncheck();
  }
  await expect(summary).toHaveText("4 de 5 candidatos cumplen todos los criterios seleccionados");

  await page.getByRole("checkbox", { name: "Electrónico" }).uncheck();
  await expect(page.getByText("Selecciona al menos un criterio para comparar.")).toBeVisible();

  // Static alternative is always available.
  await expect(page.getByRole("table", { name: /Comparativa de candidatos/ })).toBeVisible();
});

test("story lists its sources and references link to them", async ({ page }) => {
  await page.goto("/nexora/primer-computador");
  const sources = page.getByRole("region", { name: "Fuentes y bibliografía" });
  await expect(sources.getByRole("listitem")).toHaveCount(10);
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

test("language switch on a translated story goes to its English slug", async ({ page }) => {
  await page.goto("/nexora/primer-computador");
  await page.getByRole("navigation", { name: "Cambiar idioma" }).getByRole("link", { name: /EN/ }).click();
  await expect(page).toHaveURL(/\/en\/nexora\/first-computer$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("What was the first computer?");
  expect((await page.request.get("/en/nexora/primer-computador")).status()).toBe(404);
});

test("language switch on a section that does not exist in English falls back to the home page", async ({ page }) => {
  await page.goto("/clases/redes");
  await page.getByRole("navigation", { name: "Cambiar idioma" }).getByRole("link", { name: /EN/ }).click();
  await expect(page).toHaveURL(/\/en$/);
  expect((await page.request.get("/en/classes")).status()).toBe(404);
});

test("draft appears in the preview catalog with its status", async ({ page }) => {
  await page.goto("/clases");
  const card = page.getByRole("link", { name: /Fundamentos de redes/ });
  await expect(card).toContainText("Borrador");
  await card.click();
  await expect(page).toHaveURL(/\/clases\/redes$/);
});

test("published stories carry no status badge in the preview catalog", async ({ page }) => {
  await page.goto("/nexora");
  const card = page.getByRole("link", { name: /¿Cuál fue el primer computador\?/ });
  await expect(card).toBeVisible();
  await expect(card).not.toContainText("Borrador");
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
  expect(sitemap).not.toContain("/clases/redes");
});

test("bits block: toggles and presets update the number, without hydration errors", async ({ page }) => {
  const errors = collectErrors(page);
  await page.goto("/nexora/por-que-binario");
  const block = page.locator("#contar-con-dos");
  const result = block.getByText(/^En decimal:/);
  await expect(result).toHaveText("En decimal: 32 + 8 + 2 = 42");

  const bit1 = block.getByRole("button", { name: "Bit de valor 1", exact: true });
  await expect(bit1).toHaveAttribute("aria-pressed", "false");
  await bit1.click();
  await expect(bit1).toHaveAttribute("aria-pressed", "true");
  await expect(result).toHaveText("En decimal: 32 + 8 + 2 + 1 = 43");

  await block.getByRole("button", { name: "255" }).click();
  await expect(result).toHaveText("En decimal: 128 + 64 + 32 + 16 + 8 + 4 + 2 + 1 = 255");
  await block.getByRole("button", { name: "«A» en ASCII" }).click();
  await expect(result).toHaveText("En decimal: 64 + 1 = 65");
  await expect(block.getByText(/Para encender y apagar bits hace falta JavaScript/)).toBeHidden();
  expect(errors).toEqual([]);
});

test("bits block: without JavaScript it shows the example and no controls", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto("/nexora/por-que-binario");
  const block = page.locator("#contar-con-dos");
  await expect(block.locator("button")).toHaveCount(0);
  await expect(block.getByText("En decimal: 32 + 8 + 2 = 42")).toBeVisible();
  await expect(block.getByText(/Para encender y apagar bits hace falta JavaScript/)).toBeVisible();
  await expect(block.getByText("Con 8 bits se pueden escribir 256 números distintos, del 0 al 255.")).toBeVisible();
  await context.close();
});

test("bits block: the English version is fully in English", async ({ page }) => {
  await page.goto("/en/nexora/why-binary");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Why do computers use binary?");
  const block = page.locator("#counting-with-two");
  await block.getByRole("button", { name: "“A” in ASCII" }).click();
  await expect(block.getByText(/^In decimal:/)).toHaveText("In decimal: 64 + 1 = 65");
  await expect(block.getByRole("button", { name: "Bit worth 128", exact: true })).toBeVisible();
});

test("key exchange: moving a secret updates what is sent and both keys agree", async ({ page }) => {
  const errors = collectErrors(page);
  await page.goto("/nexora/clave-publica");
  const block = page.locator("#un-secreto-a-la-vista");
  const result = block.getByText(/obtienen la misma clave/);
  await expect(result).toHaveText("Ana y Bruno obtienen la misma clave: 2. Esa clave nunca ha pasado por el canal.");

  const channel = block.getByRole("region", { name: "Canal público" });
  await expect(channel).toContainText("8 (Ana)");
  await expect(channel).toContainText("19 (Bruno)");

  // 5^7 mod 23 = 17; the key is 19^7 mod 23 = 17^15 mod 23 = 15.
  const slider = block.getByRole("slider", { name: /Número secreto de Ana/ });
  await slider.fill("7");
  await expect(channel).toContainText("17 (Ana)");
  await expect(result).toHaveText("Ana y Bruno obtienen la misma clave: 15. Esa clave nunca ha pasado por el canal.");
  await expect(block.getByText(/Para cambiar los números secretos hace falta JavaScript/)).toBeHidden();
  expect(errors).toEqual([]);
});

test("key exchange: without JavaScript the whole worked example is shown, with no controls", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto("/nexora/clave-publica");
  const block = page.locator("#un-secreto-a-la-vista");
  await expect(block.locator("input")).toHaveCount(0);
  await expect(block.getByText("Número secreto de Ana: 6")).toBeVisible();
  await expect(block.getByText(/Ana y Bruno obtienen la misma clave: 2\./)).toBeVisible();
  await expect(block.getByText(/Para cambiar los números secretos hace falta JavaScript/)).toBeVisible();
  await context.close();
});

test("key exchange: the English version is fully in English", async ({ page }) => {
  await page.goto("/en/nexora/public-key-cryptography");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("How do you share a secret with a stranger?");
  const block = page.locator("#a-secret-in-plain-sight");
  await expect(block.getByRole("slider", { name: /Bob's secret number/ })).toBeVisible();
  await expect(block.getByText(/^Alice and Bob get the same key: 2\./)).toBeVisible();
  await expect(block.getByText("Eve sees everything on the channel, but not the secret numbers.")).toBeVisible();
});

test("turing machine: steps and runs until it halts, without hydration errors", async ({ page }) => {
  const errors = collectErrors(page);
  await page.goto("/nexora/problemas-imposibles");
  const block = page.locator("#una-maquina-de-papel");
  const status = block.getByText(/^(Paso|Se ha detenido)/);
  await expect(status).toHaveText("Paso 0 · estado «derecha»");

  await block.getByRole("button", { name: "Un paso" }).click();
  await expect(status).toHaveText("Paso 1 · estado «derecha»");
  await block.getByRole("button", { name: "Ejecutar" }).click();
  await expect(status).toHaveText(
    "Se ha detenido en el paso 8: no hay ninguna regla para el estado «fin» leyendo «1».",
  );
  await expect(block.getByRole("button", { name: "Ejecutar" })).toBeDisabled();

  // Another input resets the machine.
  await block.getByRole("button", { name: "111" }).click();
  await expect(status).toHaveText("Paso 0 · estado «derecha»");
  await expect(block.getByText(/Para ejecutar la máquina paso a paso hace falta JavaScript/)).toBeHidden();
  expect(errors).toEqual([]);
});

test("turing machine: the same machine halts on one input and not on another", async ({ page }) => {
  await page.goto("/nexora/problemas-imposibles");
  const block = page.locator("#el-problema-de-la-parada");
  await block.getByRole("button", { name: "Ejecutar" }).click();
  await expect(block.getByText(/^Se ha detenido en el paso 4:/)).toBeVisible();

  await block.getByRole("button", { name: "000", exact: true }).click();
  for (let i = 0; i < 5; i++) await block.getByRole("button", { name: "Un paso" }).click();
  await expect(block.getByText("Paso 5 · estado «busca»")).toBeVisible();
});

test("turing machine: without JavaScript it shows the rules and the outcome, with no controls", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto("/nexora/problemas-imposibles");
  const block = page.locator("#una-maquina-de-papel");
  await expect(block.locator("button")).toHaveCount(0);
  await expect(
    block.getByText("Con la entrada 1011, la máquina se detiene en el paso 8 y la cinta queda así: 1100."),
  ).toBeVisible();
  await expect(block.getByRole("table", { name: "Tabla de reglas" }).locator("tbody tr")).toHaveCount(6);
  await expect(block.getByText(/Para ejecutar la máquina paso a paso hace falta JavaScript/)).toBeVisible();
  await expect(
    page.locator("#el-problema-de-la-parada").getByText("Con la entrada 0001, la máquina se detiene en el paso 4 y la cinta queda así: 0001."),
  ).toBeVisible();
  await context.close();
});

test("turing machine: the English version is fully in English", async ({ page }) => {
  await page.goto("/en/nexora/unsolvable-problems");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Are there problems no computer can solve?");
  const block = page.locator("#a-paper-machine");
  await block.getByRole("button", { name: "Run" }).click();
  await expect(block.getByText(/^Halted at step 8: there is no rule for state “done” reading “1”\.$/)).toBeVisible();
  await expect(block.getByRole("table", { name: "Rule table" })).toBeVisible();
});

test("AI story: the explorer works with its own criteria and candidates", async ({ page }) => {
  const errors = collectErrors(page);
  await page.goto("/nexora/puede-pensar-una-maquina");
  const block = page.locator("#elige-tu-definicion");
  await expect(block.getByRole("checkbox")).toHaveCount(5);
  const summary = block.getByText(/candidatos cumplen todos los criterios/);

  for (const name of ["Conversa", "Generaliza", "Supera a los expertos", "Supera la prueba de Turing"]) {
    await block.getByRole("checkbox", { name }).uncheck();
  }
  // Only "Aprende": AlphaGo and GPT-4.5.
  await expect(summary).toHaveText("2 de 4 candidatos cumplen todos los criterios seleccionados");
  await block.getByRole("checkbox", { name: "Conversa" }).check();
  await expect(summary).toHaveText("1 de 4 candidatos cumplen todos los criterios seleccionados");
  expect(errors).toEqual([]);
});

test("AI story: the English version is fully in English", async ({ page }) => {
  await page.goto("/en/nexora/can-machines-think");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Can a machine think?");
  await expect(page.locator("#choose-your-definition").getByRole("checkbox", { name: "Learns" })).toBeVisible();
});

test("float bits: presets show the stored value and the rounding error, without hydration errors", async ({ page }) => {
  const errors = collectErrors(page);
  await page.goto("/nexora/coma-flotante");
  const block = page.locator("#coma-flotante");
  await expect(block.getByText("Valor guardado: 0,0999755859375")).toBeVisible();
  await expect(block.getByText("Error de redondeo: 0,0000244140625")).toBeVisible();
  await expect(block.getByText(/0,1 \+ 0,2 da 0,2998046875, pero 0,3 se guarda como 0,300048828125/)).toBeVisible();

  await block.getByRole("button", { name: "0,5", exact: true }).click();
  await expect(block.getByText("Se guarda exactamente, sin error.")).toBeVisible();
  await block.getByRole("button", { name: "2049" }).click();
  await expect(block.getByText("Valor guardado: 2048")).toBeVisible();

  // Switching the sign bit by hand drops the intended value.
  await block.getByRole("button", { name: "Bit de signo" }).click();
  await expect(block.getByText("Valor guardado: −2048")).toBeVisible();
  await expect(block.getByText(/^Querías guardar/)).toHaveCount(0);
  await expect(block.getByText(/Para cambiar los bits hace falta JavaScript/)).toBeHidden();
  expect(errors).toEqual([]);
});

test("float bits: without JavaScript it shows the first example and no controls", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto("/nexora/coma-flotante");
  const block = page.locator("#coma-flotante");
  await expect(block.locator("button")).toHaveCount(0);
  await expect(block.getByText("Valor guardado: 0,0999755859375")).toBeVisible();
  await expect(block.getByText(/Para cambiar los bits hace falta JavaScript/)).toBeVisible();
  await context.close();
});

test("float bits: the English version uses English labels and a decimal point", async ({ page }) => {
  await page.goto("/en/nexora/floating-point");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Why doesn't 0.1 + 0.2 equal 0.3?");
  const block = page.locator("#floating-point");
  await expect(block.getByText("Stored value: 0.0999755859375")).toBeVisible();
  await expect(block.getByRole("button", { name: "Fraction bit 10" })).toBeVisible();
});

test("huffman: presets and typing update the code and the sizes, without hydration errors", async ({ page }) => {
  const errors = collectErrors(page);
  await page.goto("/nexora/cuanto-pesa-un-mensaje");
  const block = page.locator("#comprime-tu-mensaje");
  await expect(block.getByText("8 caracteres, 4 símbolos distintos")).toBeVisible();
  const huffman = block.getByRole("list", { name: "Tamaño del mensaje según cómo se codifique" }).getByRole("listitem").filter({ hasText: "Código de Huffman" });
  await expect(huffman).toContainText("14 bits");
  await expect(huffman).toContainText("1,75 por carácter");
  await expect(block.getByRole("row", { name: /^D 1 111 3$/ })).toBeVisible();

  await block.getByRole("button", { name: "tres tristes tigres tragaban trigo en un trigal" }).click();
  await expect(huffman).toContainText("164 bits");
  await expect(block.getByRole("list", { name: "Tamaño del mensaje según cómo se codifique" }).getByRole("listitem").filter({ hasText: "Límite de Shannon" })).toContainText("161,5 bits");
  await expect(block.getByRole("cell", { name: "espacio" })).toBeVisible();

  const input = block.getByRole("textbox", { name: "Escribe un mensaje" });
  await input.fill("");
  await expect(block.getByText("Escribe algo para ver cuántos bits necesita.")).toBeVisible();
  await input.fill("AAAAAAAA");
  await expect(block.getByRole("button", { name: "AAAAAAAA" })).toHaveAttribute("aria-pressed", "true");
  await expect(huffman).toContainText("8 bits");
  await expect(block.getByText(/Para escribir tu propio mensaje hace falta JavaScript/)).toBeHidden();
  expect(errors).toEqual([]);
});

test("huffman: without JavaScript it shows the first example and no controls", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto("/nexora/cuanto-pesa-un-mensaje");
  const block = page.locator("#comprime-tu-mensaje");
  await expect(block.locator("button, input")).toHaveCount(0);
  await expect(block.getByRole("list", { name: "Tamaño del mensaje según cómo se codifique" }).getByRole("listitem").filter({ hasText: "Código de Huffman" })).toContainText("14 bits");
  await expect(block.getByText(/Para escribir tu propio mensaje hace falta JavaScript/)).toBeVisible();
  await context.close();
});

test("huffman: the English version uses English labels and a decimal point", async ({ page }) => {
  await page.goto("/en/nexora/how-much-does-a-message-weigh");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("How much does a message weigh?");
  const block = page.locator("#compress-your-message");
  await expect(block.getByRole("list", { name: "Size of the message depending on how it is encoded" }).getByRole("listitem").filter({ hasText: "Huffman code" })).toContainText("1.75 per character");
  await expect(block.getByRole("textbox", { name: "Type a message" })).toBeVisible();
});

test("scheduler: turns and stepping update the chart and the narration, without hydration errors", async ({ page }) => {
  const errors = collectErrors(page);
  await page.goto("/nexora/llamadas-al-sistema");
  const block = page.locator("#comparte-la-cpu");
  await expect(block.getByText(/Con turnos de 2 ticks, los programas terminan en 24 ticks\. Uno detrás de otro, sin compartir la CPU, tardarían 37\./)).toBeVisible();

  await block.getByRole("button", { name: "8 ticks" }).click();
  await expect(block.getByText("Editor: usa la CPU por primera vez en el tick 9 y termina en el 25.")).toBeVisible();

  await block.getByRole("button", { name: "Desde el principio" }).click();
  await expect(block.getByText("Tick 1 de 25")).toBeVisible();
  await expect(block.getByText("Cálculo usa la CPU.")).toBeVisible();
  for (let i = 0; i < 9; i++) await block.getByRole("button", { name: "Siguiente" }).click();
  await expect(block.getByText("Tick 10 de 25")).toBeVisible();
  await expect(block.getByText(/Editor hace una llamada al sistema para leer del disco/)).toBeVisible();

  await block.getByRole("button", { name: "Ver todo" }).click();
  await expect(block.getByText(/^Con turnos de 8 ticks, los programas/)).toBeVisible();
  await expect(block.getByText(/Para avanzar tick a tick y cambiar el turno hace falta JavaScript/)).toBeHidden();
  expect(errors).toEqual([]);
});

test("scheduler: without JavaScript it shows the whole chart and no controls", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto("/nexora/llamadas-al-sistema");
  const block = page.locator("#comparte-la-cpu");
  await expect(block.locator("button")).toHaveCount(0);
  await expect(block.getByRole("table")).toBeVisible();
  await expect(block.getByText(/los programas terminan en 24 ticks/)).toBeVisible();
  await expect(block.getByText(/Para avanzar tick a tick y cambiar el turno hace falta JavaScript/)).toBeVisible();
  await context.close();
});

test("scheduler: the English version uses English labels", async ({ page }) => {
  await page.goto("/en/nexora/system-calls");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("What happens when a program asks the system for something?");
  const block = page.locator("#share-the-cpu");
  await expect(block.getByText(/With turns of 2 ticks, the programs finish in 24 ticks/)).toBeVisible();
  await expect(block.getByRole("button", { name: "From the start" })).toBeVisible();
});

test("stories list their original documents in Spanish, with their review status", async ({ page }) => {
  await page.goto("/nexora/clave-publica");
  const originals = page.getByRole("region", { name: "Lee el original" });
  await expect(originals.getByRole("heading", { level: 3 })).toHaveText([
    /The Possibility of Secure Non-Secret Digital Encryption/,
    /New Directions in Cryptography/,
  ]);
  await expect(originals.getByText("En revisión")).toHaveCount(2);
  await expect(originals.getByRole("link").first()).toHaveAttribute("href", "https://www.cryptocellar.org/cesg/possnse.pdf");

  await page.goto("/en/nexora/public-key-cryptography");
  await expect(page.getByRole("region", { name: "Read the original" })).toHaveCount(0);
});
