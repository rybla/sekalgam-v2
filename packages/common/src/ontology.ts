import { Type, type Static, type TSchema } from "@sinclair/typebox";
import { switchDiscriminatedUnion, type Output } from "@/utilities";

export type Var = Static<typeof Var>;
export const Var = Type.String();

export type VarTerm = Static<typeof VarTerm>;
export const VarTerm = Type.Object({
  type: Type.Literal("Var"),
  ref: Var,
});

export type LamTerm = Static<Output<typeof LamTerm>>;
export const LamTerm = <Term extends TSchema>(Term: Term) =>
  Type.Object({
    type: Type.Literal("Lam"),
    param: Var,
    body: Term,
  });

export type AppTerm = Static<Output<typeof AppTerm>>;
export const AppTerm = <Term extends TSchema>(Term: Term) =>
  Type.Object({
    type: Type.Literal("App"),
    fun: Term,
    arg: Term,
  });

export type Term = Static<typeof Term>;
export const Term = Type.Recursive((Term) =>
  Type.Union([VarTerm, LamTerm(Term), AppTerm(Term)])
);

export const printTerm = (t: Term): string =>
  switchDiscriminatedUnion(t, "type", {
    Var: (t) => t.ref,
    Lam: (t) => `${t.param} => ${printTerm(t.body)}`,
    App: (t) => {
      const { fun, args } = unrollApps(t.fun, [t.arg]);
      return `${fun.type === "Lam" ? `(${printTerm(fun)})` : printTerm(fun)} ${args.map((arg) => printTerm(arg)).join(" ")}`;
    },
  });

export const unrollApps = (
  fun: Term,
  args: Term[]
): { fun: Term; args: Term[] } =>
  switchDiscriminatedUnion(fun, "type", {
    Var: () => ({ fun, args }),
    Lam: () => ({ fun, args }),
    App: (t) => unrollApps(t.fun, [t.arg, ...args]),
  });
