import { printTerm, type Term, type Var } from "@/ontology";
import { switchDiscriminatedUnion, switchEnum } from "@/utilities";

export type Env = { name: Var; val: Term }[];

export const interpret = (
  s: Env,
  t: Term,
  mode: "eval" | "norm" = "eval"
): Term =>
  switchDiscriminatedUnion(t, "type", {
    Var: (t) => {
      const v = s.find((item) => item.name === t.ref)?.val;
      if (v === undefined) {
        if (mode === "norm") {
          return t;
        }
        throw new Error(`Unknown variable reference: ${printTerm(t)}`);
      }
      return v;
    },
    Lam: (t) =>
      ({
        type: "Lam",
        param: t.param,
        body: interpret(
          [{ name: t.param, val: { type: "Var", ref: t.param } }, ...s],
          t.body,
          "norm"
        ),
      }) as const,
    App: (t) =>
      switchEnum(mode, {
        eval: () => {
          if (t.fun.type !== "Lam") {
            throw new Error(`Malformed application: ${printTerm(t)}`);
          } else {
            return interpret(
              [{ name: t.fun.param, val: t.arg }, ...s],
              t.fun.body,
              mode
            );
          }
        },
        norm: () =>
          ({
            type: "App",
            fun: interpret(s, t.fun, mode),
            arg: interpret(s, t.arg, mode),
          }) as const,
      }),
  });
