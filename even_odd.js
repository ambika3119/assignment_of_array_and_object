const numbers = [1, 2, 3, 4, 5, 6, 7, 8];

const grouped = numbers.reduce((acc, num) => {
  if (num % 2 === 0) {
    acc.even.push(num);
  } else {
    acc.odd.push(num);
  }
  return acc;
}, { even: [], odd: [] });

console.log(grouped.even);
console.log(grouped.odd);