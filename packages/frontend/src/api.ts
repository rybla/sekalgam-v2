import type { ApiType } from "backend/api";
import type { EndpointName, Endpoints } from "common";
import { hc } from "hono/client";

const client = hc<ApiType>("http://localhost:3000/api");

export const requestEndpoint = async <Name extends EndpointName>(
  name: Name,
  input: Endpoints[Name]["input"]
): Promise<Endpoints[Name]["output"]> => {
  const response = await client["index"]["$post"]({
    json: { name, input },
  });
  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }
  return (await response.json()) as Endpoints[Name]["output"];
};
