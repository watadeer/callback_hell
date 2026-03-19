function myMap(arr, callback) {
  return arr.map((n) => {
    return callback(n);
  });
}

const result = myMap([1, 2, 3], function (x) {
  return x * 2;
});

console.log(result); // [2, 4, 6]
