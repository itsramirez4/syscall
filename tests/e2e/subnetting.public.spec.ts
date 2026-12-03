import { expect, test, type Page } from "@playwright/test";

/**
 * Subnetting trainer, end to end, as a student uses it. Answers are worked out
 * from the prompt with the independent maths below (not the site's code), so a
 * bug in exercises.ts cannot hide behind itself.
 */

/* Independent IPv4 maths (does not use the site's code). */
const toInt = (s: string) => s.split(".").reduce((a, o) => a * 256 + Number(o), 0);
const toIp = (n: number) => [24, 16, 8, 0].map((sh) => Math.floor(n / 2 ** sh) % 256).join(".");
const net = (ip: number, p: number) => Math.floor(ip / 2 ** (32 - p)) * 2 ** (32 - p);
const maskOf = (p: number) => toIp(2 ** 32 - 2 ** (32 - p));

type Expected = { fields?: Record<string, string>; same?: boolean };
function solveFromPrompt(prompt: string): Expected {
  let m: RegExpMatchArray | null;
  if ((m = prompt.match(/ACL para la red (\d+\.\d+\.\d+\.\d+)\/(\d+)\. ¿Qué wildcard/))) {
    return { fields: { Wildcard: toIp(2 ** (32 - Number(m[2])) - 1) } };
  }
  if ((m = prompt.match(/con la wildcard (\d+\.\d+\.\d+\.\d+)\. ¿Qué prefijo/))) {
    return { fields: { Prefijo: `/${32 - Math.log2(toInt(m[1]) + 1)}` } };
  }
  if ((m = prompt.match(/Tienes la red (\d+\.\d+\.\d+\.\d+)\/(\d+)\. Con VLSM/))) {
    // Requests come after the question: "A: 60 hosts B: 2 hosts …". Largest first, back to back.
    const requests = [...prompt.matchAll(/([A-E]): (\d+) hosts/g)].map((r) => ({ name: r[1], hosts: Number(r[2]) }));
    const fields: Record<string, string> = {};
    let next = toInt(m[1]);
    for (const { name, hosts } of [...requests].sort((a, b) => b.hosts - a.hosts)) {
      let size = 4;
      while (size - 2 < hosts) size *= 2;
      fields[`Dirección de red · ${name}`] = toIp(next);
      fields[`Prefijo · ${name}`] = `/${32 - Math.log2(size)}`;
      fields[`Primer host · ${name}`] = toIp(next + 1);
      fields[`Último host · ${name}`] = toIp(next + size - 2);
      next += size;
    }
    return { fields };
  }
  if ((m = prompt.match(/El host (\d+\.\d+\.\d+\.\d+)\/(\d+)/))) {
    const ip = toInt(m[1]); const p = Number(m[2]); const n = net(ip, p); const b = n + 2 ** (32 - p) - 1;
    return { fields: { "Dirección de red": toIp(n), Broadcast: toIp(b), "Primer host": toIp(n + 1), "Último host": toIp(b - 1), "Hosts útiles": String(2 ** (32 - p) - 2) } };
  }
  if ((m = prompt.match(/corresponde al prefijo \/(\d+)\?/))) return { fields: { "Máscara": maskOf(Number(m[1])) } };
  if ((m = prompt.match(/corresponde a la máscara (\d+\.\d+\.\d+\.\d+)\?/))) {
    const p = toInt(m[1]).toString(2).replace(/0+$/, "").length;
    return { fields: { Prefijo: `/${p}` } };
  }
  if ((m = prompt.match(/para (\d+) hosts/))) {
    const h = Number(m[1]); let bits = 2; while (2 ** bits - 2 < h) bits++;
    return { fields: { Prefijo: `/${32 - bits}` } };
  }
  if ((m = prompt.match(/red (\d+\.\d+\.\d+\.\d+)\/(\d+) .*al menos (\d+) subredes/))) {
    const base = Number(m[2]); const c = Number(m[3]); let bits = 0; while (2 ** bits < c) bits++;
    return { fields: { Prefijo: `/${base + bits}` } };
  }
  if ((m = prompt.match(/prefijo \/(\d+), ¿están (\S+) y (\S+) en/))) {
    const p = Number(m[1]); return { same: net(toInt(m[2]), p) === net(toInt(m[3]), p) };
  }
  throw new Error(`Unknown prompt: ${prompt}`);
}

function watchErrors(page: Page) {
  const errors: string[] = [];
  page.on("console", (msg) => { if (msg.type() === "error" || msg.type() === "warning") errors.push(msg.text()); });
  page.on("pageerror", (e) => errors.push(e.message));
  return errors;
}

/** The question, plus the VLSM requests listed under it. */
const prompt = async (page: Page) => {
  const question = await page.locator("#trainer-prompt").innerText();
  const requests = await page.locator("#trainer-prompt + ul li").allInnerTexts();
  return [question, ...requests].join(" ");
};
/**
 * Opens the trainer and waits until it is interactive. Before hydration the page
 * shows the fixed no-JS example, so reading the question too early would read that.
 */
async function open(page: Page, url: string) {
  await page.goto(url);
  await ready(page);
}
const ready = (page: Page) => expect(page.getByRole("group", { name: "Modo" })).toBeVisible();

const card = (page: Page) => page.locator("section[aria-labelledby=trainer-prompt]");

async function answerCorrectly(page: Page) {
  const expected = solveFromPrompt(await prompt(page));
  if (expected.same !== undefined) {
    await card(page).getByRole("button", { name: expected.same ? "Sí, misma subred" : "No, subredes distintas" }).click();
  } else {
    for (const [label, value] of Object.entries(expected.fields!)) await card(page).getByLabel(label, { exact: true }).fill(value);
    await page.getByRole("button", { name: "Comprobar" }).click();
  }
  await expect(page.getByRole("status")).toHaveText("¡Correcto! Todo bien.");
  await expect(page.getByRole("heading", { name: "Cómo se resuelve" })).toBeVisible();
  const steps = await card(page).locator("ol li").allInnerTexts();
  for (const step of steps) expect(step).not.toMatch(/\{|undefined|NaN/);
  return expected;
}

const kinds = ["Datos de una subred", "Máscara y prefijo", "Wildcard", "Dimensionar", "¿Misma subred?", "VLSM"];
const levelNames = ["Fácil · /24 a /30", "Medio · /16 a /30", "Difícil · /8 a /30"];

// VLSM rounds fill up to 20 fields each: give the whole file room when the machine is busy.
test.describe.configure({ mode: "parallel", timeout: 120_000 });

for (const kind of kinds) {
  for (const level of levelNames) {
    test(`correct answers are accepted: ${kind} · ${level}`, async ({ page }) => {
      const errors = watchErrors(page);
      await open(page, "/tools/subnetting");
      await page.getByRole("group", { name: "Ejercicio" }).getByRole("button", { name: kind, exact: true }).click();
      await page.getByRole("group", { name: "Nivel" }).getByRole("button", { name: level }).click();
      for (let round = 0; round < 15; round++) {
        await expect(page.getByRole("status")).toHaveText("");
        await expect(card(page).locator("p").first()).toContainText(kind);
        await answerCorrectly(page);
        await page.getByRole("button", { name: /Siguiente ejercicio/ }).click();
      }
      const stats = page.getByRole("complementary", { name: "Tu sesión" });
      await expect(stats.getByText("15 de 15")).toBeVisible();
      await expect(stats.locator("dd").first()).toHaveText("15");
      expect(errors).toEqual([]);
    });
  }
}

test("mix mode: 60 exercises in a row, all kinds appear", async ({ page }) => {
  const errors = watchErrors(page);
  await open(page, "/tools/subnetting");
  await page.getByRole("button", { name: "Mezcla" }).click();
  await page.getByRole("button", { name: "Difícil · /8 a /30" }).click();
  const seen = new Set<string>();
  for (let i = 0; i < 60; i++) {
    seen.add((await card(page).locator("p").first().innerText()).split("·").pop()!.trim().toLowerCase());
    await answerCorrectly(page);
    await page.keyboard.press("Enter"); // focus is on "Siguiente ejercicio"
  }
  expect(seen.size).toBe(6);
  await expect(page.getByRole("complementary", { name: "Tu sesión" }).locator("dd").nth(1)).toHaveText("60");
  expect(errors).toEqual([]);
});

test("wrong, invalid and empty answers are marked and the solution shown; stats count a miss", async ({ page }) => {
  await open(page, "/tools/subnetting");
  const expected = solveFromPrompt(await prompt(page)).fields!;
  await card(page).getByLabel("Dirección de red", { exact: true }).fill("1.2.3.4");
  await card(page).getByLabel("Broadcast", { exact: true }).fill("300.1.1.1");
  await card(page).getByLabel("Primer host", { exact: true }).fill(expected["Primer host"].replace(/\./g, ","));
  await card(page).getByLabel("Hosts útiles", { exact: true }).fill(expected["Hosts útiles"]);
  await page.getByRole("button", { name: "Comprobar" }).click();
  const exactly = (text: string) => new RegExp(`${text.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&")}$`);
  await expect(page.getByText(exactly(`Incorrecto · solución: ${expected["Dirección de red"]}`))).toBeVisible();
  await expect(page.getByText(exactly(`Formato no válido · solución: ${expected.Broadcast}`))).toBeVisible();
  await expect(page.getByText(exactly(`Sin responder · solución: ${expected["Último host"]}`))).toBeVisible();
  await expect(card(page).locator("[data-state=correct]")).toHaveCount(2); // comma-typed first host + hosts
  await expect(card(page).getByLabel("Dirección de red", { exact: true })).toHaveAttribute("aria-invalid", "true");
  await expect(page.getByRole("status")).toHaveText(/Casi/);
  const stats = page.getByRole("complementary", { name: "Tu sesión" });
  await expect(stats.getByText("0 de 1")).toBeVisible();
  await expect(stats.locator("dd").first()).toHaveText("0");
});

test("same-subnet: a wrong click is marked and the right answer highlighted", async ({ page }) => {
  await open(page, "/tools/subnetting");
  await page.getByRole("button", { name: "¿Misma subred?", exact: true }).click();
  const { same } = solveFromPrompt(await prompt(page));
  await card(page).getByRole("button", { name: same ? "No, subredes distintas" : "Sí, misma subred" }).click();
  await expect(page.getByRole("status")).toHaveText(/Casi/);
  await expect(card(page).locator("button[data-state=wrong]")).toHaveCount(1);
  await expect(card(page).locator("button[data-state=correct]")).toHaveText(same ? "Sí, misma subred" : "No, subredes distintas");
});

test("keyboard only: type, Enter to check, Enter for next, focus lands on the first answer", async ({ page }) => {
  await open(page, "/tools/subnetting");
  const fields = solveFromPrompt(await prompt(page)).fields!;
  await card(page).getByLabel("Dirección de red", { exact: true }).focus();
  for (const value of Object.values(fields)) { await page.keyboard.type(value); await page.keyboard.press("Tab"); }
  await card(page).getByLabel("Hosts útiles", { exact: true }).press("Enter");
  await expect(page.getByRole("status")).toHaveText("¡Correcto! Todo bien.");
  await expect(page.getByRole("button", { name: /Siguiente ejercicio/ })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(card(page).getByLabel("Dirección de red", { exact: true })).toBeFocused();
  await expect(card(page).getByLabel("Dirección de red", { exact: true })).toHaveValue("");
});

test("double-clicking Comprobar does not skip the explanation", async ({ page }) => {
  await open(page, "/tools/subnetting");
  const first = await prompt(page);
  await page.getByRole("button", { name: "Comprobar" }).dblclick();
  await expect(page.getByRole("heading", { name: "Cómo se resuelve" })).toBeVisible();
  expect(await prompt(page)).toBe(first);
  await expect(page.getByRole("complementary", { name: "Tu sesión" }).getByText("0 de 1")).toBeVisible();
});

test("double-clicking 'Ver la solución' and the yes/no buttons does not skip either", async ({ page }) => {
  await open(page, "/tools/subnetting");
  const first = await prompt(page);
  await page.getByRole("button", { name: "Ver la solución" }).dblclick();
  expect(await prompt(page)).toBe(first);
  await page.getByRole("button", { name: /Siguiente/ }).click();
  await page.getByRole("button", { name: "¿Misma subred?", exact: true }).click();
  const second = await prompt(page);
  await card(page).getByRole("button", { name: "Sí, misma subred" }).dblclick();
  expect(await prompt(page)).toBe(second);
});

test("revealed solution fills every field with the right value", async ({ page }) => {
  await open(page, "/tools/subnetting");
  const fields = solveFromPrompt(await prompt(page)).fields!;
  await page.getByRole("button", { name: "Ver la solución" }).click();
  for (const [label, value] of Object.entries(fields)) await expect(card(page).getByLabel(label, { exact: true })).toHaveValue(value);
});

test("changing type or level mid-exercise starts a clean exercise and does not count", async ({ page }) => {
  await open(page, "/tools/subnetting");
  await card(page).getByLabel("Dirección de red", { exact: true }).fill("10.0.0.0");
  await page.getByRole("button", { name: "Medio · /16 a /30" }).click();
  await expect(card(page).getByLabel("Dirección de red", { exact: true })).toHaveValue("");
  const p = await prompt(page);
  expect(Number(p.match(/\/(\d+)/)![1])).toBeGreaterThanOrEqual(16);
  await expect(page.getByText("Responde tu primer ejercicio para ver tus estadísticas.")).toBeVisible();
});

test("binary view matches the exercise", async ({ page }) => {
  await open(page, "/tools/subnetting");
  const m = (await prompt(page)).match(/El host (\S+)\/(\d+)/)!;
  await page.getByRole("button", { name: "Ver la solución" }).click();
  const rows = card(page).locator("table tr");
  const bin = (s: string) => s.split(".").map((o) => Number(o).toString(2).padStart(8, "0")).join(".");
  await expect(rows.nth(0).locator("td").first()).toHaveText(bin(m[1]));
  await expect(rows.nth(1).locator("td").first()).toHaveText(bin(maskOf(Number(m[2]))));
  const highlighted = await rows.nth(0).locator("td").first().locator("span > span").evaluateAll((spans) =>
    spans.filter((s) => s.textContent !== "." && getComputedStyle(s).color === "rgb(0, 217, 255)").length,
  );
  expect(highlighted).toBe(Number(m[2]));
});



test.describe("phone", () => {
  test.use({ viewport: { width: 320, height: 640 }, hasTouch: true, isMobile: true });
  for (const kind of kinds) {
    test(`no horizontal overflow at 320 px after the explanation: ${kind}`, async ({ page }) => {
      await open(page, "/tools/subnetting");
      await page.getByRole("button", { name: kind, exact: true }).click();
      await page.getByRole("button", { name: "Difícil · /8 a /30" }).click();
      for (let i = 0; i < 5; i++) {
        await answerCorrectly(page);
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
        await page.getByRole("button", { name: /Siguiente/ }).click();
      }
    });
  }
});

/* ---------- Direct links ---------- */

test("direct links open the trainer on a type, level and mode, and the address bar follows the choices", async ({ page }) => {
  const errors = watchErrors(page);
  await open(page, "/tools/subnetting?tipo=wildcard&nivel=medio");
  await expect(page.getByRole("group", { name: "Ejercicio" }).getByRole("button", { name: "Wildcard" })).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByRole("group", { name: "Nivel" }).getByRole("button", { name: "Medio · /16 a /30" })).toHaveAttribute("aria-pressed", "true");
  await expect(card(page).locator("p").first()).toContainText("Wildcard");
  await answerCorrectly(page);

  await page.getByRole("group", { name: "Ejercicio" }).getByRole("button", { name: "VLSM" }).click();
  await expect(page).toHaveURL(/\/tools\/subnetting\?tipo=vlsm&nivel=medio$/);
  await page.getByRole("group", { name: "Nivel" }).getByRole("button", { name: "Difícil · /8 a /30" }).click();
  await expect(page).toHaveURL(/\?tipo=vlsm&nivel=dificil$/);
  await page.reload();
  await ready(page);
  await expect(card(page).locator("p").first()).toContainText("VLSM");
  await answerCorrectly(page);

  await open(page, "/tools/subnetting?tipo=mezcla&nivel=facil&modo=examen");
  await expect(page.getByRole("group", { name: "Modo" }).getByRole("button", { name: "Examen" })).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByRole("button", { name: "Empezar examen" })).toBeVisible();

  // Unknown values fall back to the defaults instead of breaking the page.
  await open(page, "/tools/subnetting?tipo=<script>&nivel=99");
  await expect(page.getByRole("group", { name: "Ejercicio" }).getByRole("button", { name: "Datos de una subred" })).toHaveAttribute("aria-pressed", "true");
  await answerCorrectly(page);
  expect(errors).toEqual([]);
});

/* ---------- VLSM ---------- */

test("VLSM: one wrong row is pointed out field by field, the explanation lists every block", async ({ page }) => {
  await open(page, "/tools/subnetting?tipo=vlsm&nivel=facil");
  const expected = solveFromPrompt(await prompt(page)).fields!;
  const labels = Object.keys(expected);
  for (const [label, value] of Object.entries(expected)) await card(page).getByLabel(label, { exact: true }).fill(value);
  // Swap the two biggest blocks' networks: a classic mistake (not sorting).
  const [netA, netB] = labels.filter((label) => label.startsWith("Dirección de red"));
  await card(page).getByLabel(netA, { exact: true }).fill(expected[netB]);
  await card(page).getByLabel(netB, { exact: true }).fill(expected[netA]);
  await page.getByRole("button", { name: "Comprobar" }).click();
  await expect(page.getByRole("status")).toHaveText(/Casi/);
  await expect(card(page).locator("input[aria-invalid=true]")).toHaveCount(2);
  await expect(card(page).locator("input:not([aria-invalid])")).toHaveCount(labels.length - 2);
  // Anchored: "solución: 10.0.0.12" must not also match "solución: 10.0.0.128".
  const escaped = expected[netA].replace(/\./g, "\\.");
  await expect(card(page).getByText(new RegExp(`Incorrecto · solución: ${escaped}$`))).toBeVisible();
  await expect(card(page).locator("ol li").first()).toContainText("Ordena las peticiones de mayor a menor");
  await expect(card(page).locator("ol li", { hasText: "necesita" })).toHaveCount(labels.length / 4);
});

/* ---------- Exam ---------- */

async function answerExamQuestion(page: Page, right: boolean) {
  const expected = solveFromPrompt(await prompt(page));
  if (expected.same !== undefined) {
    await card(page).getByRole("button", { name: expected.same === right ? "Sí, misma subred" : "No, subredes distintas" }).click();
  } else {
    const entries = Object.entries(expected.fields!);
    for (const [i, [label, value]] of entries.entries()) {
      await card(page).getByLabel(label, { exact: true }).fill(!right && i === 0 ? "" : value);
    }
  }
  // No feedback during the exam.
  await expect(page.getByText("¡Correcto! Todo bien.")).toHaveCount(0);
  await expect(page.getByRole("heading", { name: "Cómo se resuelve" })).toHaveCount(0);
}

test("exam: 10 questions without feedback, a score that matches, a review and a shareable result", async ({ page, context }) => {
  const errors = watchErrors(page);
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await open(page, "/tools/subnetting?tipo=mezcla&nivel=medio&modo=examen");
  await page.getByRole("button", { name: "Empezar examen" }).click();
  const pattern = [true, true, false, true, true, true, false, true, true, true];
  for (let i = 0; i < 10; i++) {
    await expect(card(page).locator("p").first()).toContainText(`Pregunta ${i + 1} de 10`);
    await answerExamQuestion(page, pattern[i]);
    if (i === 3) await page.waitForTimeout(1100); // let the clock tick at least once
    await page.getByRole("button", { name: i < 9 ? /Siguiente pregunta/ : "Terminar y ver la nota" }).click();
  }
  await expect(page.getByRole("heading", { name: "Tu resultado" })).toBeFocused();
  await expect(page.getByText("8 de 10", { exact: true })).toBeVisible();
  await expect(page.getByText(/^en \d\d:\d\d$/)).toBeVisible();
  const items = page.locator("ol > li", { hasText: "Pregunta" });
  await expect(items).toHaveCount(10);
  await expect(items.filter({ hasText: "· Mal ·" })).toHaveCount(2);
  await items.nth(2).getByText("Ver tu respuesta y la solución").click();
  await expect(items.nth(2).getByRole("heading", { name: "Cómo se resuelve" })).toBeVisible();
  await expect(items.nth(2).getByRole("table").first()).toBeVisible();

  // Desktop Chrome has no file sharing here: the text is copied instead.
  await page.evaluate(() => {
    Object.defineProperty(navigator, "share", { value: undefined, configurable: true });
    Object.defineProperty(navigator, "canShare", { value: undefined, configurable: true });
  });
  await page.getByRole("button", { name: "Compartir resultado" }).click();
  await expect(page.getByText("Texto copiado. Pégalo donde quieras.")).toBeVisible();
  const copied = await page.evaluate(() => navigator.clipboard.readText());
  expect(copied).toContain("He sacado 8/10 en el examen de subnetting de Syscall Tools (Mezcla, nivel medio)");
  expect(copied).toMatch(/\/tools\/subnetting\?tipo=mezcla&nivel=medio&modo=examen$/);

  const download = page.waitForEvent("download");
  await page.getByRole("button", { name: "Descargar imagen" }).click();
  const file = await download;
  expect(file.suggestedFilename()).toBe("syscall-subnetting.png");
  const path = await file.path();
  const { readFileSync } = await import("node:fs");
  const png = readFileSync(path);
  expect(png.subarray(1, 4).toString()).toBe("PNG");
  expect(png.readUInt32BE(16)).toBe(1200);
  expect(png.readUInt32BE(20)).toBe(630);
  expect(errors).toEqual([]);
});

test("exam: native sharing gets the image, the text and the link", async ({ page }) => {
  await page.addInitScript(() => {
    (window as unknown as { shared: unknown[] }).shared = [];
    Object.defineProperty(navigator, "canShare", { value: () => true, configurable: true });
    Object.defineProperty(navigator, "share", {
      configurable: true,
      value: async (data: { files?: File[]; text?: string; url?: string }) => {
        (window as unknown as { shared: unknown[] }).shared.push({
          files: data.files?.map((f) => ({ name: f.name, type: f.type, size: f.size })),
          text: data.text,
          url: data.url,
        });
      },
    });
  });
  await open(page, "/tools/subnetting?tipo=mascara&nivel=facil&modo=examen");
  await page.getByRole("button", { name: "Empezar examen" }).click();
  for (let i = 0; i < 10; i++) {
    await answerExamQuestion(page, true);
    await page.getByRole("button", { name: i < 9 ? /Siguiente pregunta/ : "Terminar y ver la nota" }).click();
  }
  await expect(page.getByText("10 de 10", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Compartir resultado" }).click();
  await expect.poll(() => page.evaluate(() => (window as unknown as { shared: unknown[] }).shared.length)).toBe(1);
  const [shared] = (await page.evaluate(() => (window as unknown as { shared: unknown[] }).shared)) as Array<{
    files: Array<{ name: string; type: string; size: number }>;
    text: string;
    url: string;
  }>;
  expect(shared.files).toEqual([{ name: "syscall-subnetting.png", type: "image/png", size: expect.any(Number) }]);
  expect(shared.files[0].size).toBeGreaterThan(5000);
  expect(shared.text).toMatch(/^He sacado 10\/10 en el examen de subnetting de Syscall Tools \(Máscara y prefijo, nivel fácil\) en \d\d:\d\d\. ¿Me superas\?$/);
  expect(shared.url).toMatch(/\/tools\/subnetting\?tipo=mascara&nivel=facil&modo=examen$/);
});

test("exam: yes/no questions are selected, not submitted; leaving the exam starts over", async ({ page }) => {
  await open(page, "/tools/subnetting?tipo=misma-red&nivel=facil&modo=examen");
  await page.getByRole("button", { name: "Empezar examen" }).click();
  await card(page).getByRole("button", { name: "Sí, misma subred" }).click();
  await expect(card(page).getByRole("button", { name: "Sí, misma subred" })).toHaveAttribute("aria-pressed", "true");
  await card(page).getByRole("button", { name: "No, subredes distintas" }).click();
  await expect(card(page).getByRole("button", { name: "Sí, misma subred" })).toHaveAttribute("aria-pressed", "false");
  await expect(card(page).locator("p").first()).toContainText("Pregunta 1 de 10");
  await page.getByRole("button", { name: /Siguiente pregunta/ }).click();
  await expect(card(page).locator("p").first()).toContainText("Pregunta 2 de 10");
  await page.getByRole("button", { name: "Abandonar el examen" }).click();
  await expect(page.getByRole("button", { name: "Empezar examen" })).toBeVisible();
});

test("exam: blank answers score zero and the review says so", async ({ page }) => {
  await open(page, "/tools/subnetting?tipo=subred&nivel=facil&modo=examen");
  await page.getByRole("button", { name: "Empezar examen" }).click();
  for (let i = 0; i < 10; i++) await page.keyboard.press("Enter");
  await expect(page.getByText("0 de 10", { exact: true })).toBeVisible();
  const first = page.locator("ol > li", { hasText: "Pregunta" }).first();
  await first.getByText("Ver tu respuesta y la solución").click();
  await expect(first.getByRole("cell", { name: /Sin responder/ })).toHaveCount(5);
  await page.getByRole("button", { name: "Volver a practicar" }).click();
  await expect(page.getByRole("group", { name: "Modo" }).getByRole("button", { name: "Práctica" })).toHaveAttribute("aria-pressed", "true");
  await expect(page).toHaveURL(/\?tipo=subred&nivel=facil$/);
});

/* ---------- Anonymous usage counter ---------- */

test("usage counter: answers and exams send anonymous events, nothing else", async ({ page }) => {
  const sent: unknown[] = [];
  await page.route("**/api/stats", async (route) => {
    const request = route.request();
    expect(request.method()).toBe("POST");
    expect(await request.headerValue("cookie")).toBeNull();
    sent.push(request.postDataJSON());
    await route.fulfill({ status: 204 });
  });
  await open(page, "/tools/subnetting?tipo=wildcard&nivel=medio");
  await answerCorrectly(page);
  await page.getByRole("button", { name: /Siguiente/ }).click();
  await page.getByRole("button", { name: "Ver la solución" }).click();
  await page.getByRole("button", { name: /Siguiente/ }).click();
  await page.getByRole("button", { name: "Comprobar" }).click(); // empty answer: a miss
  await expect.poll(() => sent.length).toBe(3);
  expect(sent).toEqual([
    { tool: "subnetting", event: "practice", kind: "wildcard", level: "medio", result: "correct" },
    { tool: "subnetting", event: "practice", kind: "wildcard", level: "medio", result: "revealed" },
    { tool: "subnetting", event: "practice", kind: "wildcard", level: "medio", result: "wrong" },
  ]);

  await page.getByRole("group", { name: "Modo" }).getByRole("button", { name: "Examen" }).click();
  await page.getByRole("button", { name: "Empezar examen" }).click();
  for (let i = 0; i < 10; i++) {
    if (i < 6) await answerExamQuestion(page, true);
    await page.getByRole("button", { name: i < 9 ? /Siguiente pregunta/ : "Terminar y ver la nota" }).click();
  }
  await expect(page.getByText("6 de 10", { exact: true })).toBeVisible();
  await expect.poll(() => sent.length).toBe(5);
  expect(sent.slice(3)).toEqual([
    { tool: "subnetting", event: "exam-start", kind: "wildcard", level: "medio" },
    { tool: "subnetting", event: "exam-done", kind: "wildcard", level: "medio", score: 6 },
  ]);
});

test("usage counter: nothing is sent when the browser asks not to be tracked", async ({ page }) => {
  let requests = 0;
  await page.route("**/api/stats", async (route) => {
    requests++;
    await route.fulfill({ status: 204 });
  });
  await page.addInitScript(() => Object.defineProperty(navigator, "globalPrivacyControl", { value: true }));
  await open(page, "/tools/subnetting");
  await answerCorrectly(page);
  await page.getByRole("button", { name: /Siguiente/ }).click();
  await answerCorrectly(page);
  await page.waitForTimeout(500);
  expect(requests).toBe(0);
});

test("usage counter endpoint: same-site events only, counts private, off without configuration", async ({ request, baseURL }) => {
  const event = { tool: "subnetting", event: "practice", kind: "subred", level: "facil", result: "correct" };
  expect((await request.post("/api/stats", { data: event, headers: { origin: baseURL! } })).status()).toBe(204);
  expect((await request.post("/api/stats", { data: event, headers: { origin: "https://evil.example" } })).status()).toBe(403);
  expect((await request.post("/api/stats", { data: { ...event, kind: "x" }, headers: { origin: baseURL! } })).status()).toBe(400);
  // No Redis in the test build: reading is unavailable rather than open.
  expect((await request.get("/api/stats?token=anything-long-enough")).status()).toBe(404);
});
