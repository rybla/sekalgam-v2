import { getOutput, type Db } from "@/db/index";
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

export type ApiType = Output<typeof createApi>;

/**
 * Create API server instance.
 * @param db The database connection
 * @returns The API server instance.
 */
export const createApi = (db: Db) => {
  const apiManager = new ApiManager(db);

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
      const handler = apiManager.handlers[name as EndpointName] as (
        input: unknown
      ) => unknown;
      const output = await handler(input);
      return c.json(output);
    }
  );
};

class ApiManager {
  db: Db;
  handlers: EndpointHandlers;

  constructor(db: Db) {
    this.db = db;
    this.handlers = {
      interpret: async (input) => {
        try {
          const term = parseTerm("input", input);
          try {
            const cachedOutput = getOutput(this.db, term);
            const value = cachedOutput ?? interpret([], term);
            return {
              type: "success",
              value,
            };
          } catch (evalErr) {
            return {
              type: "evaluation-error",
              error:
                evalErr instanceof Error ? evalErr.message : String(evalErr),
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
            error:
              parseErr instanceof Error ? parseErr.message : String(parseErr),
          };
        }
      },
      test: async (input) => {
        return `Input: ${input}`;
      },
    };
  }
}
