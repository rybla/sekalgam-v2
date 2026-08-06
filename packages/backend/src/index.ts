import env from "./env";
import { createServer } from "./server";
import * as nodeServer from "@hono/node-server";
import { connect } from "./db/index";

export const create = () => {
  const db = connect(env.DATABASE_URL);
  return createServer(db);
};

export const serve = () => {
  const app = create();
  nodeServer.serve(
    {
      fetch: app.fetch,
      hostname: env.HOSTNAME,
      port: Number(env.PORT),
    },
    () => {
      console.log(
        `Server is running on ${env.PROTOCOL}://${env.HOSTNAME}:${env.PORT}`
      );
    }
  );
};
