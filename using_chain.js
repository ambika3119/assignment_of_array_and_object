let users = [
  { name: "X", age: 20, marks: 80 },
  { name: "Y", age: 17, marks: 75 }
];
let filteredUsers = users.filter(u => u.age > 18).filter(u => u.marks > 70);
console.log(filteredUsers);