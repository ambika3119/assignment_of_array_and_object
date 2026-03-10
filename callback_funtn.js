function processArray(arr, callback) {
  arr.forEach(el => callback(el));
}
processArray([1, 2, 3], console.log);
