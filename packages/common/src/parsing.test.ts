import { mk, type Term } from "@/ontology";
import { parseTerm } from "@/parsing";
import { printTerm } from "@/printing";

describe("roundtrip-print-parse", () => {
  const testRoundtrip = (name: string, t: Term) =>
    test(name, () => expect(parseTerm("test", printTerm(t))).toEqual<Term>(t));

  testRoundtrip("variable", mk.var("x"));

  testRoundtrip("lambda", mk.lam("x", mk.var("x")));

  testRoundtrip("nested lambdas", mk.lams(["x", "y", "z"], mk.var("y")));

  testRoundtrip("application", mk.app(mk.var("f"), mk.var("x")));

  testRoundtrip(
    "nested applications",
    mk.apps(mk.var("f"), [mk.var("x"), mk.var("y"), mk.var("z")])
  );

  testRoundtrip(
    "applied lambda",
    mk.app(mk.lam("x", mk.var("x")), mk.var("y"))
  );

  testRoundtrip(
    "argument lambda",
    mk.app(mk.var("f"), mk.lam("x", mk.var("x")))
  );
});
