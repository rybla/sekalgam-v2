/// <reference types="vitest/config" />

import { storybookTest } from "@storybook/addon-vitest/vitest-plugin";
import react from "@vitejs/plugin-react";
import { playwright } from "@vitest/browser-playwright";
import fs from "fs";
import { fileURLToPath } from "url";
import path from "path";
import { defineConfig } from "vite";
import { hostname, port } from "backend/constants";
import packageInfo from "./src/packageInfo.json" with { type: "json" };

const dirname =
  typeof import.meta.dirname !== "undefined"
    ? import.meta.dirname
    : path.dirname(fileURLToPath(import.meta.url));

function multiPageEntrypointsPlugin() {
  const router_path = "./src/Router.tsx";
  const index_path = "./dist/index.html";
  return {
    name: "multi-page-entrypoints",
    closeBundle() {
      if (!fs.existsSync(router_path)) {
        console.warn(
          `Failed to find a React router at "${router_path}", so, skipping multi-page entrypoint generation.`
        );
        return;
      }
      if (!fs.existsSync(index_path)) {
        console.warn(
          `Failed to find a index HTML file at "${index_path}", so, skipping multi-page entrypoint generation.`
        );
        return;
      }
      const index_content = fs.readFileSync(index_path, {
        encoding: "utf-8",
      });
      for (const page_path of fs.globSync("./src/page/**/*.page.tsx")) {
        const match = page_path.match(/^(?:\.\/)?src\/page\/(.*)\.page\.tsx$/);
        if (!match) {
          console.warn(
            `Failed to extract page route from page path "${page_path}", so, skipping entrypoint generation`
          );
          continue;
        }
        const page_route = match[1];
        const entrypoint_filepaths = [
          `./dist/${page_route}.html`,
          `./dist/${page_route}/index.html`,
        ];
        for (const filepath of entrypoint_filepaths) {
          fs.mkdirSync(path.dirname(filepath), {
            recursive: true,
          });
          fs.writeFileSync(filepath, index_content, {
            encoding: "utf-8",
          });
        }
      }
      console.log("");
    },
  };
}

export default defineConfig({
  plugins: [react(), multiPageEntrypointsPlugin()],
  root: "src",
  cacheDir: path.resolve(import.meta.dirname, "node_modules", ".vite"),
  build: {
    outDir: path.resolve(import.meta.dirname, "dist"),
    emptyOutDir: true,
    rolldownOptions: {
      input: ["index.html"],
      output: {
        manualChunks(id) {
          if (id.includes("node_modules")) {
            if (id.includes("@mantine/core")) {
              return "mantine";
            }
            if (id.includes("@phosphor-icons/react")) {
              return "phosphor";
            }
            if (
              id.includes("react") ||
              id.includes("react-dom") ||
              id.includes("react-router-dom")
            ) {
              return "react-vendor";
            }
            if (id.includes("shiki") || id.includes("@shikijs")) {
              if (id.includes("langs") || id.includes("themes")) {
                return;
              }
              return "shiki-vendor";
            }
            return "vendor";
          }
        },
      },
    },
    chunkSizeWarningLimit: 1000,
  },
  resolve: {
    tsconfigPaths: true,
    alias: {
      "@": path.resolve(dirname, "src"),
    },
  },
  test: {
    globals: true,
    environment: "jsdom",
    exclude: ["**/node_modules/**", "**/dist/**"],
    setupFiles: path.resolve(dirname, "vitest.setup.mjs"),
    projects: [
      {
        extends: true,
        root: dirname,
        test: {
          name: "unit",
          include: ["**/*.test.ts"],
          setupFiles: [],
        },
      },
      {
        extends: true,
        plugins: [
          // The plugin will run tests for the stories defined in your Storybook config
          // See options at: https://storybook.js.org/docs/next/writing-tests/integrations/vitest-addon#storybooktest
          storybookTest(),
        ],
        test: {
          name: "storybook",
          browser: {
            enabled: true,
            headless: true,
            provider: playwright({}),
            instances: [
              {
                browser: "chromium",
              },
            ],
          },
        },
      },
    ],
  },
});
