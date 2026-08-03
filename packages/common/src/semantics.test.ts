import { mk, type Term } from "@/ontology";
import { interpret } from "@/semantics";

describe("norm", () => {
  test("norm x", () => {
    expect(interpret([], mk.var("x"), "norm")).toEqual<Term>(mk.var("x"));
  });
});
