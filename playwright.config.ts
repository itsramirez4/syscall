import { defineConfig, devices } from "@playwright/test";

/**
 * Two servers:
 *  - "public":  production build (drafts hidden)      → port 3100
 *  - "preview": preview build (drafts visible + noindex) → port 3101
 * Build both first with `npm run test:e2e` (see package.json).
 */
export default defineConfig({
  testDir: "tests/e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: [["list"]],
  use: { trace: "retain-on-failure" },
  projects: [
    {
      name: "public",
      testMatch: /public\.spec\.ts/,
      use: { ...devices["Desktop Chrome"], baseURL: "http://localhost:3100" },
    },
    {
      name: "public-mobile",
      testMatch: /mobile\.spec\.ts/,
      use: { ...devices["Pixel 7"], baseURL: "http://localhost:3100" },
    },
    {
      name: "preview",
      testMatch: /preview\.spec\.ts/,
      use: { ...devices["Desktop Chrome"], baseURL: "http://localhost:3101" },
    },
  ],
  webServer: [
    {
      command: "npx next start -p 3100",
      url: "http://localhost:3100",
      reuseExistingServer: !process.env.CI,
      timeout: 120_000,
    },
    {
      command: "npx next start -p 3101",
      url: "http://localhost:3101",
      reuseExistingServer: !process.env.CI,
      timeout: 120_000,
      env: { NEXT_DIST_DIR: ".next-preview", SYSCALL_CONTENT_PREVIEW: "true" },
    },
  ],
});
