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

  return api;
}

/**
 * Create server instance.
 * @returns The server instance.
 */
export function createServer() {
  console.log("Starting backend server...");

  const app = new Hono();

  app.route("/api", createApi());

  const frontendDistPathCandidates = [
    path.resolve(import.meta.dirname, "../../../frontend/dist"),
    path.resolve(import.meta.dirname, "../../frontend/dist"),
  ];

  const frontendDistPath = frontendDistPathCandidates.find((p) =>
    fs.existsSync(p)
  );
  if (frontendDistPath === undefined) {
    throw new Error("Failed to located frontend distribution path.");
  }

  app.use("/*", serveStatic({ root: frontendDistPath }));

  return app;
}
