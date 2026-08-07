import env from "@/env";
import { createServer } from "@/server";
import * as nodeServer from "@hono/node-server";
import { connect } from "@/db/index";

export const create = () => {
  console.log("Creating server instance ...");

  const db = connect(env.DATABASE_URL);
  const server = createServer(db);

  console.log("Successfully created server instance!");
  return server;
};

export const serve = () => {
  console.log("Serving ...");

  const app = create();

  console.log("Starting Node server ...");
  nodeServer.serve(
    {
      fetch: app.fetch,
      hostname: env.HOSTNAME,
      port: Number(env.PORT),
    },
    () => {
      console.log(
        `Server is running on "${env.PROTOCOL}://${env.HOSTNAME}:${env.PORT}"`
      );
    }
  );
};
