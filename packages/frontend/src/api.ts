import {
  EndpointSchemas,
  type EndpointHandler,
  type EndpointHandlers,
  type EndpointName,
} from "common";
import type { Hono } from "hono";
import { hc } from "hono/client";
import type { BlankEnv } from "hono/types";
import type { ContentfulStatusCode } from "hono/utils/http-status";
import type { JSONValue } from "hono/utils/types";

/**
 * Client for the API hosted by the backend Hono server.
 */
const client = hc<
  // This Hono type must match `ApiType` in "packages/backend/src/api.ts"
  Hono<
    BlankEnv,
    {
      "/": {
        $post: {
          input: {
            json: {
              name: string;
              input: unknown;
            };
          };
          output: JSONValue;
          outputFormat: "json";
          status: ContentfulStatusCode;
        };
      };
    },
    "/api"
  >
>("/api");

export const handler: EndpointHandler = (async (
  name: string,
  input: unknown
) => {
  const response = await client["index"].$post({
    json: { name, input },
  });
  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }
  return await response.json();
}) as EndpointHandler;

export const handlers: EndpointHandlers = Object.keys(EndpointSchemas).reduce(
  (handlers, name) => {
    // @ts-expect-error -- TypeScript can't handle unions of functions for this use case.
    handlers[name as EndpointName] = async (
      input: unknown
    ): Promise<unknown> => {
      const response = await client["index"].$post({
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
