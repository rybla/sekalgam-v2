import Type, { type Static } from "typebox";

export type Var = Static<typeof Var>;
export const Var = Type.String();

export type Term = Type.Static<typeof TermModule.Term>;
export type VarTerm = Type.Static<typeof TermModule.Var>;
export type LamTerm = Type.Static<typeof TermModule.Lam>;
export type AppTerm = Type.Static<typeof TermModule.App>;

export const TermModule = Type.Module({
  Term: Type.Union([Type.Ref("Var"), Type.Ref("Lam"), Type.Ref("App")]),
  Var: Type.Object({
    type: Type.Literal("Var"),
    ref: Var,
  }),
  Lam: Type.Object({
    type: Type.Literal("Lam"),
    param: Var,
    body: Type.Ref("Term"),
  }),
  App: Type.Object({
    type: Type.Literal("App"),
    fun: Type.Ref("Term"),
    arg: Type.Ref("Term"),
  }),
});

export const Term = TermModule["Term"];
export const VarTerm = TermModule["Var"];
export const LamTerm = TermModule["Lam"];
export const AppTerm = TermModule["App"];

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
