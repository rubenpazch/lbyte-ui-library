import { storybookTest } from "@storybook/addon-vitest/vitest-plugin";
import { playwright } from "@vitest/browser-playwright";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

/**
 * Cada historia es una prueba en Chromium: se dibuja, corre su `play` y pasa por axe
 * (parámetro `a11y.test` de .storybook/preview.ts). Es lo mismo que muestran las pestañas
 * Interactions y Accessibility, pero para todas a la vez y también en el CI.
 */
export default defineConfig({
  plugins: [
    storybookTest({
      configDir: fileURLToPath(new URL(".storybook", import.meta.url)),
      storybookScript: "pnpm storybook --no-open",
    }),
  ],
  test: {
    name: "historias",
    browser: {
      enabled: true,
      headless: true,
      provider: playwright({ contextOptions: { reducedMotion: "reduce" } }),
      instances: [{ browser: "chromium" }],
    },
  },
});
