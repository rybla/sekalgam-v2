import { Term } from "@/ontology";
import Type from "typebox";

export type Endpoints = {
  [name in keyof EndpointSchemas]: {
    input: Type.Static<(typeof EndpointSchemas)[name]["input"]>;
    output: Type.Static<(typeof EndpointSchemas)[name]["output"]>;
  };
};

export type EndpointSchemas = typeof EndpointSchemas;
export const EndpointSchemas = {
  interpret: {
    input: Type.String(),
    output: Type.Object({
      type: Type.Literal("success"),
      value: Term,
    }),
  },
  test: {
    input: Type.String(),
    output: Type.String(),
  },
} as const;

export type EndpointName = keyof EndpointSchemas;
