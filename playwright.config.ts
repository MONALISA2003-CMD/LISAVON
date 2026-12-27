import { defineConfig, devices } from "@playwright/test";
export default defineConfig({
  testDir: "./tests/e2e",
  use: { baseURL: "http://localhost:3000", ...devices["Desktop Chrome"] },
  webServer: { command: process.env.PLAYWRIGHT_PRODUCTION === "1" ? "npm start" : "npm run dev",
    url: "http://localhost:3000/api/health", reuseExistingServer: !process.env.CI, timeout: 120_000 }
});
