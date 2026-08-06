import { Term } from "@/ontology";
import Type from "typebox";

export type EndpointSchemas = typeof EndpointSchemas;
export const EndpointSchemas = {
  interpret: {
    input: Type.String(),
    output: Type.Union([
      Type.Object({
        type: Type.Literal("success"),
        value: Term,
      }),
      Type.Object({
        type: Type.Literal("parsing-error"),
        error: Type.Object({
          line: Type.Number(),
          column: Type.Number(),
          message: Type.String(),
        }),
      }),
      Type.Object({
        type: Type.Literal("evaluation-error"),
        error: Type.String(),
      }),
    ]),
  },
  test: {
    input: Type.String(),
    output: Type.String(),
  },
} as const;

export type EndpointName = keyof EndpointSchemas;

export type Endpoints = {
  [Name in EndpointName]: {
    input: Type.Static<(typeof EndpointSchemas)[Name]["input"]>;
    output: Type.Static<(typeof EndpointSchemas)[Name]["output"]>;
  };
};

export type EndpointInputBody = {
  [Name in EndpointName]: {
    name: Name;
    input: Type.Static<(typeof EndpointSchemas)[Name]["input"]>;
  };
}[EndpointName];

export type EndpointHandlers = {
  [Name in EndpointName]: (
    input: Endpoints[Name]["input"]
  ) => Promise<Endpoints[Name]["output"]>;
};

export type EndpointHandler = EndpointHandlers[EndpointName];
