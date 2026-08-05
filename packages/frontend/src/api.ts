import type { EndpointName, Endpoints } from "common";
import { hc } from "hono/client";

const client = hc<ApiType>("http://localhost:3000/");

export const requestEndpoint = async <Name extends EndpointName>(
  name: Name,
  input: Endpoints[Name]["input"]
): Promise<Endpoints[Name]["output"]> => {
  // return await client.app.$post({ name, input })
  throw new Error("TODO");
};
