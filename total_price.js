let prices = [100, 200, 300];
let discounted = prices.map(p => p - p * 0.10);
let totalDiscounted = discounted.reduce((acc, val) => acc + val, 0);
console.log( totalDiscounted);
