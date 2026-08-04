/// <reference types="vitest/config" />

import path from "path";
import { defineConfig } from "vite";

export default defineConfig({
  cacheDir: path.resolve(import.meta.dirname, "node_modules", ".vite"),
  build: {
    outDir: path.resolve(import.meta.dirname, "dist"),
    emptyOutDir: true,
    lib: {
      entry: path.resolve(import.meta.dirname, "exe/serve.ts"),
      formats: ["es"],
      fileName: "serve.js",
    },
    ssr: true,
  },
  ssr: {
    noExternal: true,
  },
  define: {
    FRONTEND_DIST_PATH: JSON.stringify(
      path.resolve(import.meta.dirname, "../frontend/dist")
    ),
  },
  resolve: {
    tsconfigPaths: true,
    alias: {
      "@": path.resolve(import.meta.dirname, "src"),
    },
  },
  test: {
    globals: true,
    environment: "node",
    setupFiles: path.resolve(import.meta.dirname, "vitest.setup.mjs"),
    projects: [
      {
        extends: true,
        root: import.meta.dirname,
        test: {
          name: "unit",
          include: ["**/*.test.ts"],
          setupFiles: [],
        },
      },
    ],
  },
});
