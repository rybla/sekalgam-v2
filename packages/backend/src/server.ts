import { serveStatic } from "@hono/node-server/serve-static";
import fs from "fs";
import { Hono } from "hono";
import { createApi } from "@/api";
import { cors } from "hono/cors";

// declare const FRONTEND_DIST_PATH: string;

/**
 * Create server instance.
 * @returns The server instance.
 */
export function createServer() {
  const app = new Hono();

  app.use(cors());

  app.route("/api", createApi());

  if (!fs.existsSync(FRONTEND_DIST_PATH)) {
    throw new Error("Failed to located frontend distribution path.");
  }

  app.use("/*", serveStatic({ root: FRONTEND_DIST_PATH }));

  return app;
}
