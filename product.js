let products = [
  { name: "Mobile", price: 20000 },
  { name: "Laptop", price: 50000 },
  { name: "TV", price: 30000 }
];

let costly = products.filter(p => p.price > 25000);
console.log(costly);
