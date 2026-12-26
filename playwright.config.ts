import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "tests/e2e",
  workers: 3,
  timeout: 60000,
  expect: { timeout: 12000 },
  use: {
    baseURL: "http://localhost:4180",
    viewport: { width: 1440, height: 940 },
    permissions: ["clipboard-read", "clipboard-write"],
  },
  webServer: {
    command: "pnpm preview --port 4180",
    url: "http://localhost:4180",
    reuseExistingServer: !process.env.CI,
    timeout: 120000,
  },
});
