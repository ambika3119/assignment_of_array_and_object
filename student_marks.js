let marks = [55, 65, 70, 40, 80];
let graceMarks= marks.filter(m => m > 60).map(m => m + 5);
console.log(graceMarks);