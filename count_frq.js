let arr = ["a", "b", "a", "c", "b", "a"];
let freq = arr.reduce((acc, val) => {
  acc[val] = (acc[val] || 0) + 1;
  return acc;
}, {});
console.log( freq);
