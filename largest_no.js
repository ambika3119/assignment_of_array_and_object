let arr = [5, 12, 80, 25, 3];
let largest = arr.reduce((max, val) => val > max ? val : max);
console.log(largest);
