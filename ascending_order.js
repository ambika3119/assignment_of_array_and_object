let products = [
  { name: "A", price: 300 },
  { name: "B", price: 100 },
  { name: "C", price: 200 }
];
products.sort((a, b) => a.price - b.price);
console.log( products);
