import { createApi } from "@/api";
import { serveStatic } from "@hono/node-server/serve-static";
import fs from "fs";
import { Hono } from "hono";
import { cors } from "hono/cors";

/**
 * Create server instance.
 * @returns The server instance.
 */
export function createServer() {
  const app = new Hono();

  app.use(cors());

  app.route("/api", createApi());

  if (fs.existsSync(FRONTEND_DIST_PATH)) {
    app.use("/*", serveStatic({ root: FRONTEND_DIST_PATH }));
  }

  return app;
}
