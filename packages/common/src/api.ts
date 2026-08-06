import { Term } from "@/ontology";
import { ParsingErrorInfo } from "@/parsing";
import Type from "typebox";

export type InterpretationOutput = Type.Static<typeof InterpretationOutput>;
const InterpretationOutput = Type.Union([
  Type.Object({
    type: Type.Literal("evaluated"),
    cached: Type.Boolean(),
    value: Term,
  }),
  Type.Object({
    type: Type.Literal("parsing-error"),
    error: ParsingErrorInfo,
  }),
  Type.Object({
    type: Type.Literal("evaluation-error"),
    error: Type.String(),
  }),
]);

export type EndpointSchemas = typeof EndpointSchemas;
export const EndpointSchemas = {
  interpret: {
    input: Type.String(),
    output: InterpretationOutput,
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
