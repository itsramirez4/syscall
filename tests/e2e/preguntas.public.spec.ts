import { expect, test, type Page } from "@playwright/test";

/* Question bank: practice by topic, mock exam, topic pages and direct links. */

function watchErrors(page: Page) {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  return errors;
}

async function ready(page: Page) {
  await expect(page.getByRole("button", { name: "Simulacro", exact: true })).toBeEnabled();
  // Wait for hydration: the topic select only reacts once React is running.
  await page.waitForFunction(() => {
    const button = document.querySelector("main button[aria-pressed]");
    return button !== null && Object.keys(button).some((key) => key.startsWith("__react"));
  });
}

test("practice: answer, see if it is right with the explanation, and move on", async ({ page }) => {
  const errors = watchErrors(page);
  const events: Array<Record<string, unknown>> = [];
  await page.route("**/api/stats", async (route) => {
    events.push(JSON.parse(route.request().postData() ?? "{}"));
    await route.fulfill({ status: 204 });
  });
  await page.goto("/tools/preguntas?tema=wifi");
  await ready(page);
  await expect(page.getByRole("combobox", { name: "Tema" })).toHaveValue("wifi");
  await expect(page.getByText(/^Pregunta 1 de 10 · Wi-Fi$/)).toBeVisible();

  // Pick a wrong answer on purpose: any option that is not marked right afterwards.
  const options = page.locator("main fieldset label");
  await expect(options).toHaveCount(4);
  await options.first().click();
  const verdict = page.locator("p[aria-live]");
  await expect(verdict).toHaveText(/^(¡Correcta!|No es correcta\. La respuesta es: .+)$/);
  await expect(page.getByText("Respuesta correcta", { exact: true })).toHaveCount(1);
  // Once answered, the options are locked.
  await expect(page.locator("main fieldset input")).toHaveCount(4);
  for (const input of await page.locator("main fieldset input").all()) await expect(input).toBeDisabled();
  await expect.poll(() => events.length).toBe(1);
  expect(events[0]).toEqual({ tool: "red", event: "use", item: "preguntas", page: "propia" });

  await page.getByRole("button", { name: "Siguiente →" }).click();
  await expect(page.getByText(/^Pregunta 2 de 10/)).toBeVisible();
  await expect(verdict).toHaveText("");

  await page.getByRole("combobox", { name: "Tema" }).selectOption("ipv6");
  await expect(page).toHaveURL(/tema=ipv6/);
  await expect(page.getByText(/^Pregunta 1 de 10 · IPv6$/)).toBeVisible();
  expect(events).toHaveLength(1);
  expect(errors).toEqual([]);
});

test("practice: finishing a topic offers to review the questions you missed", async ({ page }) => {
  await page.goto("/tools/preguntas?tema=comandos");
  await ready(page);
  for (let i = 0; i < 10; i++) {
    // Always pick option A: some will be right, some wrong.
    await page.locator("main fieldset label").first().click();
    await page.getByRole("button", { name: "Siguiente →" }).click();
  }
  const done = page.getByRole("heading", { name: /^Has terminado el tema: \d+ de 10 correctas\.$/ });
  await expect(done).toBeVisible();
  const right = Number((await done.textContent())!.match(/(\d+) de 10/)![1]);
  if (right < 10) {
    await page.getByRole("button", { name: `Repasar las ${10 - right} falladas` }).click();
    await expect(page.getByText(new RegExp(`^Pregunta 1 de ${10 - right}`))).toBeVisible();
  }
});

test("mock exam: 20 questions, a mark, results by topic and a review", async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto("/tools/preguntas?modo=simulacro");
  await ready(page);
  await page.getByRole("button", { name: "Empezar el simulacro" }).click();
  await expect(page.getByText(/^Pregunta 1 de 20$/)).toBeVisible();
  for (let i = 0; i < 20; i++) {
    if (i % 4 === 3) {
      await page.getByRole("button", { name: i === 19 ? "Terminar y ver la nota" : "Dejar en blanco" }).click();
    } else {
      await page.locator("main fieldset label").nth(i % 4).click();
      // No feedback during the exam.
      await expect(page.getByText("Respuesta correcta", { exact: true })).toHaveCount(0);
      await page.getByRole("button", { name: i === 19 ? "Terminar y ver la nota" : "Siguiente →" }).click();
    }
  }
  const title = page.getByRole("heading", { level: 2, name: /^\d+ de 20$/ });
  await expect(title).toBeFocused();
  const right = Number((await title.textContent())!.split(" ")[0]);
  expect(right).toBeLessThanOrEqual(15); // 5 were left blank
  await expect(page.locator("table tbody tr")).toHaveCount(10);
  const card = page.locator("section", { has: title });
  await expect(card.locator("ol > li")).toHaveCount(20 - right);
  await expect(page.getByText("Tu respuesta: En blanco")).toHaveCount(5);
  await page.getByRole("button", { name: "Hacer otro simulacro" }).click();
  await expect(page.getByRole("button", { name: "Empezar el simulacro" })).toBeVisible();
  expect(errors).toEqual([]);
});

test("topic pages list every question with its answer, without JavaScript, and are in the sitemap", async ({ browser, request }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto("/tools/preguntas/ipv4-subredes");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Preguntas de IPv4 y subredes");
  await expect(page).toHaveTitle("Preguntas tipo test de IPv4 y subredes con respuestas · Syscall Tools");
  await expect(page.locator("main ol > li h2")).toHaveCount(11);
  const first = page.locator("#ipv4-red-21");
  await first.getByText("Ver la respuesta").click();
  await expect(first.getByText("Respuesta: 172.16.40.0")).toBeVisible();
  await expect(page.getByRole("link", { name: "Practicar este tema →" })).toHaveAttribute("href", "/tools/preguntas?tema=ipv4-subredes");
  await context.close();

  const sitemap = await (await request.get("/sitemap.xml")).text();
  for (const path of ["/tools/preguntas", "/tools/preguntas/modelo-osi", "/tools/preguntas/comandos"]) expect(sitemap, path).toContain(`${path}</loc>`);
  expect((await request.get("/tools/preguntas/no-existe")).status()).toBe(404);
});
