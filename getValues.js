const students = [
  { name: "Ambika", marks: 85 },
  { name: "Avinash", marks: 90 },
  { name: "Prashanth", marks: 78 }
];

function getValues(array, key) {
  return array.map(obj => obj[key]);
}

console.log(getValues(students, "marks"));