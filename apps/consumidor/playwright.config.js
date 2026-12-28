import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "pruebas",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: 0,
  reporter: process.env.CI ? [["list"], ["html", { open: "never" }]] : "list",
  use: { baseURL: "http://localhost:5190", reducedMotion: "reduce" },
  webServer: {
    command: "pnpm exec vite preview",
    url: "http://localhost:5190",
    reuseExistingServer: false,
  },
});
