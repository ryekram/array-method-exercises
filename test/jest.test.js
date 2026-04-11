import {
  add,
  camelize,
  filterRange,
  filterRangeInPlace,
  sortDesc,
  copySorted,
  shuffleArr,
  uniqueArr,
  mapToName,
  mapToObject,
  sortByAge,
  getAverageAge,
  groupById,
} from "../src/scripts/function.js";

test("should add two numbers correctly", () => {
  expect(add(2, 3)).toBe(5);
});

test("remove all dashes, and capitalize first letter of each words", () => {
  expect(camelize("background-color")).toBe("backgroundColor");
  expect(camelize("list-style-image")).toBe("listStyleImage");
  expect(camelize("-webkit-transition")).toBe("WebkitTransition");
});

test("Recieve an array and 2 number. return all numbers between two number given", () => {
  expect(filterRange([5, 3, 8, 1], 1, 4)).toEqual([3, 1]);
  expect(filterRange([8, 4, 60, 1, 6], 2, 10)).toEqual([8, 4, 6]);
});

test("Recieve an array and 2 number. removes from it all values except those that are between a and b", () => {
  expect(filterRangeInPlace([29, 7, 53, 32, 63], 20, 56)).toEqual([29, 53, 32]);
});
test("Sort in decreasing order", () => {
  expect(sortDesc([5, 2, 1, -10, 8])).toEqual([8, 5, 2, 1, -10]);
  expect(sortDesc([61, 17, 44, 55, 56])).toEqual([61, 56, 55, 44, 17]);
});

test("Copy an array and sort the new array", () => {
  let arr = ["HTML", "JavaScript", "CSS"];
  let sorted = copySorted(arr);
  expect(sorted).toEqual(["CSS", "HTML", "JavaScript"]);
  expect(arr).toEqual(["HTML", "JavaScript", "CSS"]);
});

test("shuffles (randomly reorders) elements of the array", () => {
  // first encounter of what to test on a certain function that has randomness.
  // good to check :
  // array length
  // array same values still by sorting the default, and the result of the function and joining them to use toEqual function.
  // create a state of initial state if it changes during the loop of running the function
  let arr = [1, 2, 3];
  const result = shuffleArr([...arr]);
  let changed = false;
  expect(result.length).toBe(arr.length);
  expect(result.sort()).toEqual(arr.sort());
  for (let i = 0; i < 10; i++) {
    const result = shuffleArr([...arr]);
    if (result.join("") !== arr.join("")) {
      changed = true;
      break;
    }
  }
  expect(changed).toBe(true);
});

test("return an array with unique items of arr", () => {
  let strings = [
    "Hare",
    "Krishna",
    "Hare",
    "Krishna",
    "Krishna",
    "Krishna",
    "Hare",
    "Hare",
    ":-O",
  ];
  console.log(uniqueArr(strings));
  expect(uniqueArr(strings)).toEqual(["Hare", "Krishna", ":-O"]);
});

test("Return a stringify names from object", () => {
  let john = { name: "John", age: 25 };
  let pete = { name: "Pete", age: 30 };
  let mary = { name: "Mary", age: 28 };

  let users = [john, pete, mary];

  expect(mapToName(users)).toEqual("John, Pete, Mary");
});

test("Return a object with fullnames of each user", () => {
  let john = { name: "John", surname: "Smith", id: 1 };
  let pete = { name: "Pete", surname: "Hunt", id: 2 };
  let mary = { name: "Mary", surname: "Key", id: 3 };

  let users = [john, pete, mary];
  let usersMapped = mapToObject(users);

  expect(usersMapped).toEqual([
    { fullName: "John Smith", id: 1 },
    { fullName: "Pete Hunt", id: 2 },
    { fullName: "Mary Key", id: 3 },
  ]);
  expect(usersMapped[0].id).toEqual(1); // 1
  expect(usersMapped[0].fullName).toEqual("John Smith"); // John Smith
});

test("Sort users by age", () => {
  let john = { name: "John", age: 25 };
  let pete = { name: "Pete", age: 30 };
  let mary = { name: "Mary", age: 28 };

  let arr = [pete, john, mary];

  sortByAge(arr);

  // now: [john, mary, pete]
  expect(arr[0].name).toEqual("John"); // John
  expect(arr[1].name).toEqual("Mary"); // Mary
  expect(arr[2].name).toEqual("Pete"); // Pete
});

test("Get the average age of the users", () => {
  let john = { name: "John", age: 25 };
  let pete = { name: "Pete", age: 30 };
  let mary = { name: "Mary", age: 28 };

  let arr = [pete, john, mary];

  // now: [john, mary, pete]
  expect(getAverageAge(arr)).toEqual(28); // John
});

test("Create a group object ID for each users", () => {
  let users = [
    { id: "john", name: "John Smith", age: 20 },
    { id: "ann", name: "Ann Smith", age: 24 },
    { id: "pete", name: "Pete Peterson", age: 31 },
  ];

  let usersById = groupById(users);
  expect(usersById).toEqual({
    john: { id: "john", name: "John Smith", age: 20 },
    ann: { id: "ann", name: "Ann Smith", age: 24 },
    pete: { id: "pete", name: "Pete Peterson", age: 31 },
  }); // John
});
