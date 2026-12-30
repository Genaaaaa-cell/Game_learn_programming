import react from "@vitejs/plugin-react";
import tailwind from "@tailwindcss/vite";
import { defineConfig } from "vitest/config";
import { playwright } from "@vitest/browser-playwright";

// Component tests need the installed branded binaries, not bundled Chromium.
export default defineConfig({
  plugins: [react(), tailwind()],
  test: {
    include: ["tests/**/*.browser.tsx"],
    testTimeout: 45000,
    browser: {
      enabled: true,
      headless: true,
      screenshotDirectory: "test-results",
      instances: ["chrome", "msedge"].map((channel) => ({
        name: channel,
        browser: "chromium" as const,
        provider: playwright({ launchOptions: { channel } }),
      })),
    },
  },
});
