function calculate(operation) {
  if (operation === "add") return (a, b) => a + b;
  if (operation === "multiply") return (a, b) => a * b;
}
let add = calculate("add");
console.log( add(5, 10));
