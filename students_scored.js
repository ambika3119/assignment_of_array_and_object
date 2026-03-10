let students = [
  { name: "Ajay", marks: 80 },
  { name: "John", marks: 60 }
];
let topStudents = students.filter(s => s.marks > 75).map(s => s.name);
console.log(topStudents);
