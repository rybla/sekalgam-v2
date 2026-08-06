import { createServer } from "./server";

describe("server", () => {
  const app = createServer();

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
