import type { SubTermPosition, Term } from "@/ontology";
import { switchDiscriminatedUnion } from "@/utilities";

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
