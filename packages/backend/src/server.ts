import { createApi } from "./api";
import { serveStatic } from "@hono/node-server/serve-static";
import fs from "fs";
import { Hono } from "hono";
import { cors } from "hono/cors";
import type { Db } from "./db/index";

/**
 * Create server instance.
 * @param db The database connection.
 * @returns The server instance.
 */
export const createServer = (db: Db) => {
  const app = new Hono();

  app.use(cors());

  app.route("/api", createApi(db));

  if (fs.existsSync(FRONTEND_DIST_PATH)) {
    app.use("/*", serveStatic({ root: FRONTEND_DIST_PATH }));
  }

  return app;
};
