import type { Term } from "@/ontology";
import { interpret } from "@/semantics";

describe("norm", () => {
  test("norm x", () => {
    expect(
      interpret(
        [],
        {
          type: "Var",
          ref: "x",
        },
        "norm"
      )
    ).toEqual<Term>({
      type: "Var",
      ref: "x",
    });
  });
});
