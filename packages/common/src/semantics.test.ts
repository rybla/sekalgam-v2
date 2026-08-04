import { mk, type Term } from "@/ontology";
import { interpret } from "@/semantics";

describe("norm", () => {
  test("norm x", () => {
    expect(
      interpret([{ name: "x", val: mk.var("x") }], mk.var("x"), "norm")
    ).toEqual<Term>(mk.var("x"));
  });
});
