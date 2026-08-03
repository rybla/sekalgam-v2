import { mk } from "@/ontology";
import { printTerm } from "@/printing";

describe("printing", () => {
  test("print variable", () => {
    expect(printTerm(mk.var("x"))).toBe("x");
  });

  test("lambda", () => {
    expect(printTerm(mk.lam("x", mk.var("x")))).toBe("x => x");
  });

  test("nested lambdas", () => {
    expect(printTerm(mk.lam("x", mk.lam("y", mk.lam("z", mk.var("y")))))).toBe(
      "x y z => y"
    );
  });

  test("nested lambdas, using `mk.lams`", () => {
    expect(printTerm(mk.lams(["x", "y", "z"], mk.var("y")))).toBe("x y z => y");
  });

  test("application", () => {
    expect(printTerm(mk.app(mk.var("f"), mk.var("x")))).toBe("f x");
  });

  test("nested applications", () => {
    expect(
      printTerm(
        mk.app(
          mk.app(mk.app(mk.var("f"), mk.var("x")), mk.var("y")),
          mk.var("z")
        )
      )
    ).toBe("f x y z");
  });

  test("nested applications, using `mk.apps`", () => {
    expect(
      printTerm(mk.apps(mk.var("f"), [mk.var("x"), mk.var("y"), mk.var("z")]))
    ).toBe("f x y z");
  });

  test("applied lambda", () => {
    expect(printTerm(mk.app(mk.lam("x", mk.var("x")), mk.var("y")))).toBe(
      "(x => x) y"
    );
  });

  test("argument lambda", () => {
    expect(printTerm(mk.app(mk.var("f"), mk.lam("x", mk.var("x"))))).toBe(
      "f (x => x)"
    );
  });
});
