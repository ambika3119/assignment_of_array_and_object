let products = [
  { name: "Mobile", price: 20000 },
  { name: "Laptop", price: 50000 },
  { name: "TV", price: 30000 }
];
let totalPrice = products.reduce((acc, p) => acc + p.price, 0);
console.log(totalPrice);
