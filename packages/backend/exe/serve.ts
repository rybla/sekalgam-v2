import { env } from "@/env";
import { createServer } from "@/server";
import { serve } from "@hono/node-server";

try {
  const app = createServer();

  serve(
    {
      fetch: app.fetch,
      hostname: env.HOSTNAME,
      port: Number(env.PORT),
    },
    (info) => {
      console.log(`Server is running on http://${env.HOSTNAME}:${info.port}`);
    }
  );
} catch (err) {
  console.error(err);
  process.exit(1);
}
