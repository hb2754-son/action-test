const test = require('node:test');
const assert = require('node:assert');
const { calculate } = require('../js/calc.js');

test('사칙연산', () => {
  assert.strictEqual(calculate('6', '+', '2'), 8);
  assert.strictEqual(calculate('6', '-', '2'), 4);
  assert.strictEqual(calculate('6', '*', '2'), 12);
  assert.strictEqual(calculate('6', '/', '2'), 3);
});

test('소수 오차를 정리한다', () => {
  assert.strictEqual(calculate('0.1', '+', '0.2'), 0.3);
});

test('0으로 나누면 오류', () => {
  assert.throws(() => calculate('1', '/', '0'), /0으로/);
});

test('빈 값이나 숫자가 아니면 오류', () => {
  for (const bad of ['', '  ', 'abc']) {
    assert.throws(() => calculate(bad, '+', '1'), /숫자/);
    assert.throws(() => calculate('1', '+', bad), /숫자/);
  }
});

test('결과가 너무 크면 오류', () => {
  assert.throws(() => calculate('1e308', '*', '10'), /범위/);
});

test('모르는 연산자는 오류', () => {
  assert.throws(() => calculate('1', '%', '2'), /연산자/);
});
