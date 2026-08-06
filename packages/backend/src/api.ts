import { tbValidator } from "@hono/typebox-validator";
import {
  mk,
  type EndpointHandlers,
  type EndpointName,
  type Output,
} from "common";
import { Hono } from "hono";
import Type from "typebox";

const handlers: EndpointHandlers = {
  interpret: async (input) => {
    return {
      type: "success",
      value: mk.var(input),
    } as const;
  },
  test: async (input) => {
    return `Input: ${input}`;
  },
};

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
      const handler = handlers[name as EndpointName] as (
        input: unknown
      ) => unknown;
      const output = await handler(input);
      return c.json(output);
    }
  );
};
