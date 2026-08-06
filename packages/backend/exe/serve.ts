import { hostname, port } from "@/constants";
import { createServer } from "@/server";
import { serve } from "@hono/node-server";

try {
  const app = createServer();

  serve(
    {
      fetch: app.fetch,
      hostname: hostname,
      port: Number(port),
    },
    () => {
      console.log(`Server is running on http://${hostname}:${port}`);
    }
  );
} catch (err) {
  console.error(err);
  process.exit(1);
}
