import { switchDiscriminatedUnion } from "@/utilities";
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

/**
 * Pretty-print a term as a string.
 * @param t The input term.
 * @param position The position of this term as a sub-term.
 * @returns The pretty-printed term.
 */
export const printTerm = (t: Term, position?: SubTermPosition): string =>
  switchDiscriminatedUnion(t, "type", {
    Var: (t) => t.ref,
    Lam: (t) => {
      const { params, body } = unrollLams([t.param], t.body);
      return parenthesizeIf(
        (["App.fun", "App.arg"] as (SubTermPosition | undefined)[]).includes(
          position
        ),
        `${params.join(" ")} => ${printTerm(body, "Lam.body")}`
      );
    },
    App: (t) => {
      const { fun, args } = unrollApps(t.fun, [t.arg]);
      return parenthesizeIf(
        (["App.arg"] as (SubTermPosition | undefined)[]).includes(position),
        `${printTerm(fun, "App.fun")} ${args.map((arg) => printTerm(arg, "App.arg")).join(" ")}`
      );
    },
  });

export const parenthesizeIf = (condition: boolean, s: string) =>
  condition ? `(${s})` : s;

/**
 * Unroll nested lambdas.
 * @param params The accumulated parameters.
 * @param body The nested body.
 * @returns The fully unrolled nested lambdas, with a parameter for each nested lambda and the body of the most deeply nested lambda.
 */
export const unrollLams = (
  params: string[],
  body: Term
): { params: string[]; body: Term } =>
  switchDiscriminatedUnion(body, "type", {
    Var: () => ({ params, body }),
    Lam: (t) => unrollLams([...params, t.param], t.body),
    App: () => ({ params, body }),
  });

/**
 * Unroll nested applications.
 * @param fun The nested applicant function.
 * @param args The accumulated arguments.
 * @returns The fully unrolled nested applications, with an argument for each nested application and the applicant function of the most deeply nested application.
 */
export const unrollApps = (
  fun: Term,
  args: Term[]
): { fun: Term; args: Term[] } =>
  switchDiscriminatedUnion(fun, "type", {
    Var: () => ({ fun, args }),
    Lam: () => ({ fun, args }),
    App: (t) => unrollApps(t.fun, [t.arg, ...args]),
  });
