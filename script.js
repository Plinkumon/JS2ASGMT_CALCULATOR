function appendToDisplay(value) {
  document.getElementById("display").value += value;
}

function clearDisplay() {
  document.getElementById("display").value = '';
}

function calculate() {
  try {
    let result = eval(document.getElementById("display").value);
    document.getElementById("display").value = result;
  } catch (error) {
    document.getElementById("display").value = "Error";
  }
}

function square() {
  let val = document.getElementById("display").value;
  if (!isNaN(val) && val !== '') {
    document.getElementById("display").value = val*val;
  }
}

function cube() {
  let val1 = document.getElementById("display").value;
  if (!isNaN(val1) && val1 !== '') {
    document.getElementById("display").value = val1*val1*val1;
  }
}
function deleteLast() {
  const display = document.getElementById("display");
  display.value = display.value.slice(0, -1);
}
