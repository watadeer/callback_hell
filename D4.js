console.log('A'); // 1번

setTimeout(function () {
  // 3번
  console.log('B');
}, 0);

console.log('C'); // 2번

/*
Q. “왜 B가 바로 실행되지 않나요?”
A. 위 코드에서 console.log('A')는 콜 스택에 등록 및 즉시 실행됩니다(1번).
setTimeout은 내부에 있는 콜백 함수를 비동기로 처리하기 위해 webAPI에 콜백 함수를 넘깁니다.
console.log('C')도 마찬가지로 콜 스택에 등록 및 실행됩니다(2번).
setTimeout으로 설정한 시간이 지난 후 콜백 함수는 태스크 큐에 등록됩니다.
이후 이벤트 루프를 통해 콜백 함수가 콜 스택에 등록되고 해당 함수가 실행됩니다(3번).
*/
