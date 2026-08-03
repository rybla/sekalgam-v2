import { Type, type Static, type TSchema } from "@sinclair/typebox";

export type Var = Static<typeof Var>;
export const Var = Type.String();

export type VarTerm = { type: "Var"; ref: string };
export const VarTerm = Type.Object({
  type: Type.Literal("Var"),
  ref: Var,
});

export type LamTerm = { type: "Lam"; param: string; body: Term };
export const LamTerm = <Term extends TSchema>(Term: Term) =>
  Type.Object({
    type: Type.Literal("Lam"),
    param: Var,
    body: Term,
  });

export type AppTerm = { type: "App"; fun: Term; arg: Term };
export const AppTerm = <Term extends TSchema>(Term: Term) =>
  Type.Object({
    type: Type.Literal("App"),
    fun: Term,
    arg: Term,
  });

export type Term =
  | { type: "Var"; ref: string }
  | { type: "Lam"; param: string; body: Term }
  | { type: "App"; fun: Term; arg: Term };

export const Term = Type.Recursive((Term) =>
  Type.Union([VarTerm, LamTerm(Term), AppTerm(Term)])
);

export type SubTermPosition = "Lam.body" | "App.fun" | "App.arg";

/**
 * Convenience functions for constructing terms.
 */
export const mk = {
  var: (ref: string): VarTerm => ({ type: "Var", ref }),
  lam: (param: string, body: Term): LamTerm => ({
    type: "Lam",
    param,
    body,
  }),
  lams: (params: string[], body: Term): Term =>
    params.reduceRight((body, param) => mk.lam(param, body), body),
  app: (fun: Term, arg: Term): AppTerm => ({
    type: "App",
    fun,
    arg,
  }),
  apps: (fun: Term, args: Term[]): Term =>
    args.reduce((fun, arg) => mk.app(fun, arg), fun),
} as const;
