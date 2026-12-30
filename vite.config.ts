import react from "@vitejs/plugin-react";
import tailwind from "@tailwindcss/vite";
import { defineConfig } from "vitest/config";
export default defineConfig({
  plugins: [react(), tailwind()],
  // Evidence images are not app assets; Windows can lock them during copies.
  server: { watch: { ignored: ["**/docs/screenshots/**"] } },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("/node_modules/@lezer/")) return "syntax";
          if (
            id.includes("/node_modules/@codemirror/") ||
            id.includes("/node_modules/codemirror/")
          )
            return "editor";
        },
      },
    },
  },
  test: { environment: "jsdom", include: ["tests/**/*.test.ts?(x)"] },
});
