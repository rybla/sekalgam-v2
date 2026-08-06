import type { ApiType } from "backend/api";
import { hostname, port, protocol } from "backend/constants";
import {
  EndpointSchemas,
  type EndpointHandler,
  type EndpointHandlers,
  type EndpointName,
} from "common";
import { hc } from "hono/client";

const client = hc<ApiType>(`${protocol}://${hostname}:${port}/api`);

export const handler: EndpointHandler = (async (
  name: string,
  input: unknown
) => {
  const response = await client["index"]["$post"]({
    json: { name, input },
  });
  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }
  return await response.json();
}) as EndpointHandler;

export const handlers: EndpointHandlers = Object.keys(EndpointSchemas).reduce(
  (handlers, name) => {
    // @ts-expect-error -- TypeScript can't handle unions of functions
    handlers[name as EndpointName] = async (
      input: unknown
    ): Promise<unknown> => {
      const response = await client["index"]["$post"]({
        json: { name, input },
      });
      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }
      return await response.json();
    };
    return handlers;
  },
  {} as EndpointHandlers
);
