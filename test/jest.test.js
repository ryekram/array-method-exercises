import { add, camelize, filterRange, filterRangeInPlace } from "../src/scripts/function.js";

test("should add two numbers correctly", () => {
expect(add(2, 3)).toBe(5);
});

test("remove all dashes, and capitalize first letter of each words", () => {
  expect(camelize("background-color")).toBe("backgroundColor");
  expect(camelize("list-style-image")).toBe('listStyleImage');
  expect(camelize("-webkit-transition")).toBe('WebkitTransition');
})

test("Recieve an array and 2 number. return all numbers between two number given", () => {
  expect(filterRange([5, 3, 8, 1], 1, 4)).toEqual([3, 1])
  expect(filterRange([8, 4, 60, 1, 6], 2, 10)).toEqual([8, 4, 6])
})

test("Recieve an array and 2 number. removes from it all values except those that are between a and b", () => {
  expect(filterRangeInPlace([29, 7, 53, 32, 63], 20, 56)).toEqual([29, 53, 32])
} )