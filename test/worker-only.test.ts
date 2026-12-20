import { expect, test } from "vitest";
test("fails only inside a worker", () => {
  expect(process.cwd()).not.toContain("mutation-workers");
});
