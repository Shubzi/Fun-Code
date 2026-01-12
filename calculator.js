
let display = document.getElementById('display');

function appendValue(value) {
  display.value += value;
}

function clearDisplay() {
  display.value = '';
}

function calculate() {
  try {
    display.value = eval(display.value);
  } catch {
    display.value = 'Error';
  }
}
// Press Enter to calculate
display.addEventListener('keyup', function(e) {
  if (e.key === 'enter') {
    e.preventDefault();
    calculate();
  }
});
