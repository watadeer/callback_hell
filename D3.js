function myForEach(arr, callback) {
  // 작성
  arr.forEach((c, i) => {
    callback(c, i);
  });
}

myForEach(['a', 'b', 'c'], function (item, index) {
  console.log(index, item);
});
