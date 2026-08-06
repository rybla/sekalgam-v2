/// <reference types="vitest/config" />

import path from "path";
import { defineConfig, loadEnv } from "vite";
import devServer from "@hono/vite-dev-server";
import { nodeAdapter } from "@hono/vite-dev-server/node";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, import.meta.dirname, "");
  process.env = { ...process.env, ...env };

  return {
    cacheDir: path.resolve(import.meta.dirname, "node_modules", ".vite"),
    server: {
      port: Number(process.env.PORT || 3000),
      host: process.env.HOSTNAME || "localhost",
    },
    plugins: [
      devServer({
        entry: "server.ts",
        adapter: nodeAdapter,
        exclude: [
          /^\/@.+$/,
          /\?t\=\d+$/,
          /^\/node_modules\/.*/,
          /^\/\.vite\/.*/,
        ],
      }),
    ],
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
      external: ["better-sqlite3"],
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
  };
});
