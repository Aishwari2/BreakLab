import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",
  use: { baseURL: "http://127.0.0.1:5317" },
  webServer: [
    {
      reuseExistingServer: !process.env.CI,
      command: "npm run dev -- --host 127.0.0.1 --port 5317 --strictPort",
      url: "http://127.0.0.1:5317/tests/worker.html",
    },
    {
      reuseExistingServer: !process.env.CI,
      command:
        "npm run build && npm run preview -- --host 127.0.0.1 --port 5318 --strictPort",
      url: "http://127.0.0.1:5318/",
    },
  ],
  projects: [
    {
      name: "chromium",
      use: { browserName: "chromium", channel: process.env.PLAYWRIGHT_CHANNEL },
    },
    { name: "firefox", use: { browserName: "firefox" } },
    { name: "webkit", use: { browserName: "webkit" } },
  ],
});
