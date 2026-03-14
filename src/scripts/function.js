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
