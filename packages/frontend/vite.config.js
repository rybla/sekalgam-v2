import react from "@vitejs/plugin-react";
import { resolve } from "path";
import { defineConfig } from "vite";
import packageConfig from "./src/package.json";

// https://vite.dev/config/
export default defineConfig({
  base: `/${packageConfig.name}`,
  plugins: [react()],
  root: resolve(__dirname, "src"),
  publicDir: resolve(__dirname, "public"),
  build: {
    outDir: resolve(__dirname, "dist"),
    emptyOutDir: true,
  },
});
