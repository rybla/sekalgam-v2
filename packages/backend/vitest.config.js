import { dirname, resolve } from "path";
import { fileURLToPath } from "url";
import { defineConfig } from "vitest/config";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export default defineConfig({
  define: {
    FRONTEND_DIST_PATH: JSON.stringify(resolve(__dirname, "../frontend/dist")),
  },
  resolve: {
    alias: {
      "@": resolve(__dirname, "./src"),
    },
  },
  test: {
    include: ["**/*.test.ts"],
    passWithNoTests: true,
    environment: "node",
    globals: true,
    testTimeout: 10000,
  },
});
