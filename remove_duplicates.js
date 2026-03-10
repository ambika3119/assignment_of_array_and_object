let arr= [1, 2, 2, 3, 4, 4];
let unique = arr.filter((val, idx, self) => self.indexOf(val) === idx);
console.log(unique);

