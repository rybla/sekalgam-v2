import { Hono } from "hono";
import { zValidator } from "@hono/zod-validator";
import z from "zod";

console.log("Starting backend server...");

const app = new Hono();

export type ApiType = typeof api;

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

app.route("/api", api);

export default app;
