export function add(a, b) {
  return a + b;
}

export function camelize(string) {
  let arrString = string.split("-");
  let capitalize = arrString.map((word, index) => {
    if (index === 0 || word === "") return word;
    return word.charAt(0).toUpperCase() + word.slice(1);
  });
  return capitalize.join('');
}

export function filterRange(arrList, num1, num2) {
  let filtered = arrList.filter((current) => {
    console.log(current);
      if(current >= num1 && current <= num2 ) {
        return current;
      }
  })
  return filtered;
}

export function filterRangeInPlace(arrList, num1, num2) {
  for (let index = 0; index < arrList.length; index++) {
    if(arrList[index] < num1 || arrList[index] > num2) {
      arrList.splice(index, 1)
    }
  }
  return arrList;
}
filterRange([8, 4, 60, 1, 6], 2, 10)
filterRangeInPlace([5, 3, 8, 1], 1, 4)
