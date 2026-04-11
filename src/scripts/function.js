export function add(a, b) {
  return a + b;
}

export function camelize(string) {
  let arrString = string.split("-");
  let capitalize = arrString.map((word, index) => {
    if (index === 0 || word === "") return word;
    return word.charAt(0).toUpperCase() + word.slice(1);
  });
  return capitalize.join("");
}

export function filterRange(arrList, num1, num2) {
  let filtered = arrList.filter((current) => {
    if (current >= num1 && current <= num2) {
      return current;
    }
  });
  return filtered;
}

export function filterRangeInPlace(arrList, num1, num2) {
  for (let index = 0; index < arrList.length; index++) {
    if (arrList[index] < num1 || arrList[index] > num2) {
      arrList.splice(index, 1);
    }
  }
  return arrList;
}

export function sortDesc(arrList) {
  return arrList.sort((current, next) => next - current);
}

export function copySorted(arrList) {
  return arrList.slice().sort();
}

export function shuffleArr(arrList) {
  return arrList.sort(() => Math.random() - 0.5); //this results randomness of truth and false. so sort() will randomize the order base on this randomness
}
export function uniqueArr(arrList) {
  // return arrList.filter((item, index, arrSelf) => arrSelf.indexOf(item) === index)
  let result = [];
  for (const item of arrList) {
    if (!result.includes(item)) {
      result.push(item);
    }
  }
  return result;
}

//expectation
// John, Pete, Mary
export function mapToName(users) {
  let names = users.map((user) => user.name).join(", ");
  return names;
}

export function mapToObject(users) {
  return users.map((user) => {
    return {
      fullName: `${user.name} ${user.surname}`,
      id: user.id,
    };
  });
}

// Sort users by age
export function sortByAge(arr) {
  return arr.sort((current, next) => current.age - next.age  )
}

// Get average age
export function getAverageAge(arr) {
  let averageAge = arr.reduce((prev, current) =>  prev + current.age , 0) / arr.length
  return Math.round(averageAge)
}

// Create keyed object from array

export function groupById(users) {
// usersById = {
//   john: {id: 'john', name: "John Smith", age: 20},
//   ann: {id: 'ann', name: "Ann Smith", age: 24},
//   pete: {id: 'pete', name: "Pete Peterson", age: 31},
// }
  return users.reduce(( accumulator, user ) => {
     accumulator[user.id] = user
     return accumulator
  }, {})
}