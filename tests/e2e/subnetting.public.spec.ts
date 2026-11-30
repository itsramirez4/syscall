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

const prompt = (page: Page) => page.locator("#trainer-prompt").innerText();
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

const kinds = ["Datos de una subred", "Máscara y prefijo", "Dimensionar", "¿Misma subred?"];
const levelNames = ["Fácil · /24 a /30", "Medio · /16 a /30", "Difícil · /8 a /30"];

test.describe.configure({ mode: "parallel" });

for (const kind of kinds) {
  for (const level of levelNames) {
    test(`correct answers are accepted: ${kind} · ${level}`, async ({ page }) => {
      const errors = watchErrors(page);
      await page.goto("/tools/subnetting");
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

test("mix mode: 40 exercises in a row, all kinds appear", async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto("/tools/subnetting");
  await page.getByRole("button", { name: "Mezcla" }).click();
  await page.getByRole("button", { name: "Difícil · /8 a /30" }).click();
  const seen = new Set<string>();
  for (let i = 0; i < 40; i++) {
    seen.add((await card(page).locator("p").first().innerText()).split("·").pop()!.trim().toLowerCase());
    await answerCorrectly(page);
    await page.keyboard.press("Enter"); // focus is on "Siguiente ejercicio"
  }
  expect(seen.size).toBe(4);
  await expect(page.getByRole("complementary", { name: "Tu sesión" }).locator("dd").nth(1)).toHaveText("40");
  expect(errors).toEqual([]);
});

test("wrong, invalid and empty answers are marked and the solution shown; stats count a miss", async ({ page }) => {
  await page.goto("/tools/subnetting");
  const expected = solveFromPrompt(await prompt(page)).fields!;
  await card(page).getByLabel("Dirección de red", { exact: true }).fill("1.2.3.4");
  await card(page).getByLabel("Broadcast", { exact: true }).fill("300.1.1.1");
  await card(page).getByLabel("Primer host", { exact: true }).fill(expected["Primer host"].replace(/\./g, ","));
  await card(page).getByLabel("Hosts útiles", { exact: true }).fill(expected["Hosts útiles"]);
  await page.getByRole("button", { name: "Comprobar" }).click();
  await expect(page.getByText(`Incorrecto · solución: ${expected["Dirección de red"]}`)).toBeVisible();
  await expect(page.getByText(`Formato no válido · solución: ${expected.Broadcast}`)).toBeVisible();
  await expect(page.getByText(`Sin responder · solución: ${expected["Último host"]}`)).toBeVisible();
  await expect(card(page).locator("[data-state=correct]")).toHaveCount(2); // comma-typed first host + hosts
  await expect(card(page).getByLabel("Dirección de red", { exact: true })).toHaveAttribute("aria-invalid", "true");
  await expect(page.getByRole("status")).toHaveText(/Casi/);
  const stats = page.getByRole("complementary", { name: "Tu sesión" });
  await expect(stats.getByText("0 de 1")).toBeVisible();
  await expect(stats.locator("dd").first()).toHaveText("0");
});

test("same-subnet: a wrong click is marked and the right answer highlighted", async ({ page }) => {
  await page.goto("/tools/subnetting");
  await page.getByRole("button", { name: "¿Misma subred?", exact: true }).click();
  const { same } = solveFromPrompt(await prompt(page));
  await card(page).getByRole("button", { name: same ? "No, subredes distintas" : "Sí, misma subred" }).click();
  await expect(page.getByRole("status")).toHaveText(/Casi/);
  await expect(card(page).locator("button[data-state=wrong]")).toHaveCount(1);
  await expect(card(page).locator("button[data-state=correct]")).toHaveText(same ? "Sí, misma subred" : "No, subredes distintas");
});

test("keyboard only: type, Enter to check, Enter for next, focus lands on the first answer", async ({ page }) => {
  await page.goto("/tools/subnetting");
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
  await page.goto("/tools/subnetting");
  const first = await prompt(page);
  await page.getByRole("button", { name: "Comprobar" }).dblclick();
  await expect(page.getByRole("heading", { name: "Cómo se resuelve" })).toBeVisible();
  expect(await prompt(page)).toBe(first);
  await expect(page.getByRole("complementary", { name: "Tu sesión" }).getByText("0 de 1")).toBeVisible();
});

test("double-clicking 'Ver la solución' and the yes/no buttons does not skip either", async ({ page }) => {
  await page.goto("/tools/subnetting");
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
  await page.goto("/tools/subnetting");
  const fields = solveFromPrompt(await prompt(page)).fields!;
  await page.getByRole("button", { name: "Ver la solución" }).click();
  for (const [label, value] of Object.entries(fields)) await expect(card(page).getByLabel(label, { exact: true })).toHaveValue(value);
});

test("changing type or level mid-exercise starts a clean exercise and does not count", async ({ page }) => {
  await page.goto("/tools/subnetting");
  await card(page).getByLabel("Dirección de red", { exact: true }).fill("10.0.0.0");
  await page.getByRole("button", { name: "Medio · /16 a /30" }).click();
  await expect(card(page).getByLabel("Dirección de red", { exact: true })).toHaveValue("");
  const p = await prompt(page);
  expect(Number(p.match(/\/(\d+)/)![1])).toBeGreaterThanOrEqual(16);
  await expect(page.getByText("Responde tu primer ejercicio para ver tus estadísticas.")).toBeVisible();
});

test("binary view matches the exercise", async ({ page }) => {
  await page.goto("/tools/subnetting");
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
      await page.goto("/tools/subnetting");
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
