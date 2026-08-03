import { greet } from ".";

test("simple greeting", () => {
  expect(greet("Bob")).toContain("Bob");
});
