import { connect, migrate } from "@/db/common";
import { evaluationsTable } from "@/db/schema";
import env from "@/env";
import { createServer } from "@/server";
import { parseTerm } from "common";

describe("server", () => {
  const db = connect(":memory:");
  migrate(db, env.MIGRATIONS_DIRPATH);

  const app = createServer(db);

  test('OPTIONS "/api" preflight', async () => {
    const res = await app.request("http://localhost/api", {
      method: "OPTIONS",
      headers: {
        Origin: "http://localhost:5173",
        "Access-Control-Request-Headers": "content-type",
      },
    });
    expect(res.status).toBe(204);
    expect(res.headers.get("access-control-allow-origin")).toBe("*");
    expect(res.headers.get("access-control-allow-headers")).toBe(
      "content-type"
    );
  });

  test('POST "/api" responds with JSON', async () => {
    const res = await app.request("http://localhost/api", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: "test", input: "hello" }),
    });

    expect(res.status).toBe(200);
    const json = await res.json();
    expect(json).toMatch(/hello/);
  });

  test('POST "/api" interpret success', async () => {
    const res = await app.request("http://localhost/api", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: "interpret", input: "(x => x) (y => y)" }),
    });

    expect(res.status).toBe(200);
    const json = await res.json();
    expect(json).toEqual({
      type: "success",
      value: {
        type: "Lam",
        param: "y",
        body: { type: "Var", ref: "y" },
      },
    });
  });

  test('POST "/api" interpret uses cached output from database', async () => {
    const inputExpr = "z";
    const inputTerm = parseTerm("input", inputExpr);
    const cachedOutputTerm = { type: "Var", ref: "cached_z" } as const;

    db.insert(evaluationsTable)
      .values({
        input: inputTerm,
        output: cachedOutputTerm,
      })
      .run();

    const res = await app.request("http://localhost/api", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: "interpret", input: inputExpr }),
    });

    expect(res.status).toBe(200);
    const json = await res.json();
    expect(json).toEqual({
      type: "success",
      value: cachedOutputTerm,
    });
  });

  test('POST "/api" interpret parse error', async () => {
    const res = await app.request("http://localhost/api", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: "interpret", input: "(x => x" }),
    });

    expect(res.status).toBe(200);
    const json = await res.json();
    expect(json).toEqual({
      type: "parsing-error",
      error: {
        inputName: "input",
        position: { line: 0, column: 7 },
        message: "Expected ')', found ''",
      },
    });
  });

  test('GET "/" serves frontend index.html', async () => {
    const res = await app.request("http://localhost/");
    expect(res.status).toBe(200);
    const text = await res.text();
    expect(text).toContain("<!doctype html>");
  });

  test('GET "/api/unknown" returns 404', async () => {
    const res = await app.request("http://localhost/api/unknown");
    expect(res.status).toBe(404);
  });

  test('GET "/unknown-client-route" returns 404', async () => {
    const res = await app.request("http://localhost/unknown-client-route");
    expect(res.status).toBe(404);
  });
});
