// 계산 로직만 담은 파일. 화면 코드는 app.js에 있습니다.
// 브라우저에서는 <script>로, 테스트에서는 require()로 읽습니다.
function calculate(a, op, b) {
  const x = toNumber(a);
  const y = toNumber(b);
  let result;

  if (op === '+') result = x + y;
  else if (op === '-') result = x - y;
  else if (op === '*') result = x * y;
  else if (op === '/') {
    if (y === 0) throw new Error('0으로 나눌 수 없습니다.');
    result = x / y;
  } else {
    throw new Error('알 수 없는 연산자입니다.');
  }

  if (!Number.isFinite(result)) throw new Error('결과가 계산 범위를 벗어났습니다.');
  // 0.1 + 0.2 = 0.30000000000000004 같은 소수 오차를 정리합니다.
  return Number(result.toPrecision(12));
}

function toNumber(text) {
  const value = Number(text);
  if (String(text).trim() === '' || !Number.isFinite(value)) {
    throw new Error('두 칸에 모두 숫자를 입력하세요.');
  }
  return value;
}

if (typeof module !== 'undefined') module.exports = { calculate };
