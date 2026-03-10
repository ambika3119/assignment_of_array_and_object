let studentSystem = [
  { name: "Ambika", marks: 85 },
  { name: "Arthi", marks: 72 },
  { name: "Aarav", marks: 60 }
];


studentSystem.push({ name: "Avinash", marks: 90 });

let topScorers = studentSystem.filter(s => s.marks > 75);

let avgMarks = studentSystem.reduce((acc, s) => acc + s.marks, 0) / studentSystem.length;

console.log("Top Scorers:", topScorers);
console.log("Average Marks =", avgMarks);