import { serveStatic } from "@hono/node-server/serve-static";
import { zValidator } from "@hono/zod-validator";
import type { Output } from "common";
import { Hono } from "hono";
import fs from "fs";
import path from "path";
import z from "zod";
// import packageInfo from "@/packageInfo.json";

export type ApiType = Output<typeof createServer>;

/**
 * Create API server instance.
 * @returns the API server instance.
 */
function createApi() {
  const api = new Hono();

  api.post(
    "/test",
    zValidator(
      "json",
      z.object({
        input: z.string(),
      })
    ),
    (c) => {
      const body = c.req.valid("json");
      return c.json({ text: `Hello world! Input: ${body.input}` });
    }
  );

  api.get("/test", (c) => c.json({ text: `Hello world!` }));

  return api;
}

/**
 * Create server instance.
 * @returns The server instance.
 */
export function createServer() {
  const app = new Hono();

  app.route("/api", createApi());

  const frontendDistPath =
    typeof FRONTEND_DIST_PATH !== "undefined"
      ? FRONTEND_DIST_PATH
      : path.resolve(import.meta.dirname, "../../frontend/dist");

  if (!fs.existsSync(frontendDistPath)) {
    throw new Error("Failed to located frontend distribution path.");
  }

  app.use("/*", serveStatic({ root: frontendDistPath }));

  return app;
}
