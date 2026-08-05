import { tbValidator } from "@hono/typebox-validator";
import type { EndpointName, Endpoints, Output } from "common";
import { Hono } from "hono";
import Type from "typebox";

export type ApiType = Output<typeof createApi>;

/**
 * Create API server instance.
 * @returns the API server instance.
 */
export const createApi = () => {
  return new Hono().post(
    "/",
    tbValidator(
      "json",
      Type.Object({
        name: Type.String(),
        input: Type.Unknown(),
      })
    ),
    async (c) => {
      const { name, input } = c.req.valid("json");
      // @ts-expect-error -- The contract expected of handleEndpoint is guaranteed by the client's interface to the API
      const output = await handleEndpoint(name, input);
      return c.json(output);
    }
  );
};

/**
 * Handle API endpoint.
 * @param name Endpoint name.
 * @param input Endpoint input.
 * @returns Endpoint output.
 */
export const handleEndpoint = async <Name extends EndpointName>(
  name: Name,
  input: Endpoints[Name]["input"]
): Promise<Endpoints[Name]["output"]> => {
  if (name === "test") {
    return input;
  }
  throw new Error("TODO");
};
