import { getValue, setEvaluation, type Db } from "@/db";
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

/**
 * An `ApiManager` instance is a helpful instance that maintains a database connection and API endpoint handlers. The API endpoint handlers are all implemented here.
 */
class ApiManager {
  db: Db;
  handlers: EndpointHandlers;

  constructor(db: Db) {
    this.db = db;
    this.handlers = {
      interpret: async (inputString) => {
        try {
          const input = parseTerm("input", inputString);
          try {
            const cachedValue = getValue(this.db, input);
            const value = cachedValue ?? interpret([], input);
            if (!cachedValue) {
              setEvaluation(this.db, input, value);
            }
            return {
              type: "evaluated",
              cached: cachedValue !== undefined,
              value,
            } as const;
          } catch (evalErr) {
            return {
              type: "evaluation-error",
              error:
                evalErr instanceof Error ? evalErr.message : String(evalErr),
            } as const;
          }
        } catch (parseErr) {
          if (parseErr instanceof ParsingError) {
            return {
              type: "parsing-error",
              error: parseErr.info,
            } as const;
          }
          return {
            type: "evaluation-error",
            error:
              parseErr instanceof Error ? parseErr.message : String(parseErr),
          } as const;
        }
      },
      test: async (input) => {
        return `Input: ${input}`;
      },
    };
  }
}
