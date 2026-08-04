import { mk, type Term } from "@/ontology";
import { interpret } from "@/semantics";

describe("norm", () => {
  test("norm x", () => {
    expect(
      interpret([{ name: "x", val: mk.var("x") }], mk.var("x"), "norm")
    ).toEqual<Term>(mk.var("x"));
  });
});

describe("eval", () => {
  test("eval identity application", () => {
    const id = mk.lam("x", mk.var("x"));
    const app = mk.app(id, id);
    expect(interpret([], app, "eval")).toEqual<Term>(id);
  });
});
