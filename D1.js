function filterLog(arr, callback) {
  // 작성
  arr.forEach((n) => {
    if (callback(n)) console.log(n);
  });
}

filterLog([1, 2, 3, 4, 5], function (x) {
  return x % 2 === 0;
});
// 2
// 4
