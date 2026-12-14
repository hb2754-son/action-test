const form = document.querySelector('#calc-form');
const output = document.querySelector('#result');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const { a, op, b } = form.elements;
  try {
    output.textContent = calculate(a.value, op.value, b.value);
    output.classList.remove('error');
  } catch (error) {
    output.textContent = error.message;
    output.classList.add('error');
  }
});
