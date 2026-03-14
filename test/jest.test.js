import { add, camelize } from "../src/scripts/function.js";

test("should add two numbers correctly", () => {
  expect(add(2, 3)).toBe(5);
});

test("remove all dashes, and capitalize first letter of each words", () => {
  expect(camelize("background-color")).toBe("backgroundColor");
  expect(camelize("list-style-image")).toBe('listStyleImage');
  expect(camelize("-webkit-transition")).toBe('WebkitTransition');
})