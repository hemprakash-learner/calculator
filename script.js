const buttons = document.querySelector(".buttons");
const expressionDisplay = document.querySelector("#expression");
const display = document.querySelector("#display");

let expression = "";
let previousExpression = "";
let resultVisible = false;
let errorMessage = "";

function formatExpression(value) {
  return value
    .replaceAll("*", "×")
    .replaceAll("/", "÷")
    .replaceAll("-", "−");
}

function updateDisplay() {
  if (errorMessage) {
    expressionDisplay.textContent = formatExpression(expression) + " =";
    display.textContent = errorMessage;
  } else if (resultVisible) {
    expressionDisplay.textContent =
      formatExpression(previousExpression) + " =";
    display.textContent = expression;
  } else {
    expressionDisplay.textContent = "";
    display.textContent = expression
      ? formatExpression(expression)
      : "0";
  }
}

function addDigit(digit) {
  if (resultVisible || errorMessage) {
    expression = "";
    resultVisible = false;
    errorMessage = "";
  }

  expression += digit;
}

function addDecimal() {
  if (resultVisible || errorMessage) {
    expression = "";
    resultVisible = false;
    errorMessage = "";
  }

  const currentNumber = expression.split(/[+\-*/]/).pop();

  if (currentNumber.includes(".")) return;

  if (expression === "" || /[+\-*/]$/.test(expression)) {
    expression += "0.";
  } else {
    expression += ".";
  }
}

function addOperator(operator) {
  if (errorMessage) return;

  if (expression === "") {
    if (operator === "-") expression = "-";
    return;
  }

  if (/[+\-*/]$/.test(expression)) {
    if (expression.length === 1 && expression === "-") return;
    expression = expression.slice(0, -1) + operator;
  } else {
    expression += operator;
  }

  resultVisible = false;
}

function calculate() {
  if (!expression || /[+\-*/.]$/.test(expression)) return;

  // Only allow calculator characters in the expression.
  if (!/^[0-9+\-*/.]+$/.test(expression)) {
    errorMessage = "Invalid input";
    return;
  }

  try {
    const result = Function('"use strict"; return (' + expression + ')')();

    if (!Number.isFinite(result)) {
      errorMessage = "Cannot divide by 0";
      return;
    }

    previousExpression = expression;
    expression = String(Number(result.toFixed(10)));
    resultVisible = true;
  } catch {
    errorMessage = "Invalid input";
  }
}

buttons.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;

  const action = button.dataset.action;
  const value = button.dataset.value;

  if (action === "digit") addDigit(value);
  if (action === "decimal") addDecimal();
  if (action === "operator") addOperator(value);

  if (action === "clear") {
    expression = "";
    previousExpression = "";
    resultVisible = false;
    errorMessage = "";
  }

  if (action === "delete") {
    expression = expression.slice(0, -1);
    resultVisible = false;
    errorMessage = "";
  }

  if (action === "equals") calculate();

  updateDisplay();
});

updateDisplay();