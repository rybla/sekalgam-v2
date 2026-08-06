import { tbValidator } from "@hono/typebox-validator";
import {
  ParsingError,
  interpret,
  parseTerm,
  type EndpointHandlers,
  type EndpointName,
  type Output,
} from "common";
import { Hono } from "hono";
import Type from "typebox";

const handlers: EndpointHandlers = {
  interpret: async (input) => {
    try {
      const term = parseTerm("input", input);
      try {
        // [TODO]: instead of always using `interpret`, first check if this term has a cached output in the database.
        const value = interpret([], term);
        return {
          type: "success",
          value,
        };
      } catch (evalErr) {
        return {
          type: "evaluation-error",
          error: evalErr instanceof Error ? evalErr.message : String(evalErr),
        };
      }
    } catch (parseErr) {
      if (parseErr instanceof ParsingError) {
        return {
          type: "parsing-error",
          error: parseErr.info,
        };
      }
      return {
        type: "evaluation-error",
        error: parseErr instanceof Error ? parseErr.message : String(parseErr),
      };
    }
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
