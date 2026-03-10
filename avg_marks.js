let students = [
  { name: "Ankith", marks: 70 },
  { name: "Shivani", marks: 80 },
  { name: "Prashanth", marks: 90 }
];
let avg = students.reduce((acc, s) => acc + s.marks, 0) / students.length;
let highest = students.reduce((max, s) => s.marks > max.marks ? s : max);
console.log("Average =", avg, "Highest =", highest.name);

