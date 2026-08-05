import { serveStatic } from "@hono/node-server/serve-static";
import { tbValidator } from "@hono/typebox-validator";
import fs from "fs";
import { Hono } from "hono";
import Type from "typebox";
import { handleEndpoint } from "./api";
import type { Output } from "common";

declare const FRONTEND_DIST_PATH: string;

export type ApiType = Output<typeof createApi>;

/**
 * Create API server instance.
 * @returns the API server instance.
 */
function createApi() {
  return new Hono().post(
    "/",
    tbValidator(
      "json",
      Type.Object({
        name: Type.String(),
        input: Type.Unknown(),
      })
    ),
    async (c) => {
      const { name, input } = c.req.valid("json");
      // @ts-expect-error -- The contract expected of handleEndpoint is guaranteed by the client's interface to the API
      const output = await handleEndpoint(name, input);
      return c.json(output);
    }
  );
}

/**
 * Create server instance.
 * @returns The server instance.
 */
export function createServer() {
  const app = new Hono();

  app.route("/api", createApi());

  if (!fs.existsSync(FRONTEND_DIST_PATH)) {
    throw new Error("Failed to located frontend distribution path.");
  }

  app.use("/*", serveStatic({ root: FRONTEND_DIST_PATH }));

  return app;
}
