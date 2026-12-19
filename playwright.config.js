import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./tests/e2e",

  use: {
    browserName: "chromium",
    headless: true,
    baseURL: "http://127.0.0.1:5500",
  },

  webServer: {
    command: "npx http-server . -p 5500",
    url: "http://127.0.0.1:5500",
    reuseExistingServer: !process.env.CI,
  },
});
