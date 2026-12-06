# Ex.No:06 JavaScript Calculator
## Date:06/12/2026
## REG NO:26016351

## AIM

To design and develop a simple calculator using HTML, CSS, and JavaScript to perform basic arithmetic operations such as addition, subtraction, multiplication, and division.

## ALGORITHM

1. Create an HTML page to design the calculator interface.
2. Create a display field to show the numbers and calculation results.
3. Create buttons for digits from 0 to 9 and arithmetic operators.
4. Use CSS to arrange and style the calculator buttons and display.
5. Write JavaScript functions to handle button clicks.
6. Store the entered numbers and operators in the calculator display.
7. Use JavaScript to evaluate the arithmetic expression.
8. Display the calculated result on the calculator screen.
9. Provide a clear button to reset the calculator.
10. Test the calculator with different arithmetic operations.

## PROGRAM
### `index.html`

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Midnight Glow Calculator</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <main class="calculator">
    <h1>Calculator</h1>

    <section class="screen" aria-live="polite">
      <div id="expression" class="expression"></div>
      <div id="display" class="display">0</div>
    </section>

    <section class="buttons">
      <button class="utility" data-action="clear">C</button>
      <button class="utility" data-action="delete">DEL</button>
      <button class="operator" data-action="operator" data-value="/">÷</button>
      <button class="operator" data-action="operator" data-value="*">×</button>

      <button data-action="digit" data-value="7">7</button>
      <button data-action="digit" data-value="8">8</button>
      <button data-action="digit" data-value="9">9</button>
      <button class="operator" data-action="operator" data-value="-">−</button>

      <button data-action="digit" data-value="4">4</button>
      <button data-action="digit" data-value="5">5</button>
      <button data-action="digit" data-value="6">6</button>
      <button class="operator" data-action="operator" data-value="+">+</button>

      <button data-action="digit" data-value="1">1</button>
      <button data-action="digit" data-value="2">2</button>
      <button data-action="digit" data-value="3">3</button>
      <button class="equals" data-action="equals">=</button>

      <button class="zero" data-action="digit" data-value="0">0</button>
      <button data-action="decimal">.</button>
    </section>
  </main>

  <script src="script.js"></script>
</body>
</html>
```

### `style.css`

```css
* {
  box-sizing: border-box;
}

body {
  min-height: 100vh;
  margin: 0;
  display: grid;
  place-items: center;
  padding: 20px;
  background: radial-gradient(circle at top, #30204f, #11101b 65%);
  color: #f5f1ff;
  font-family: Arial, sans-serif;
}

.calculator {
  width: min(100%, 360px);
  padding: 24px;
  border: 1px solid #ffffff20;
  border-radius: 24px;
  background: #1b1928;
  box-shadow: 0 20px 60px #0008, 0 0 35px #9b5cff20;
}

h1 {
  margin: 0 0 18px;
  color: #d9c5ff;
  font-size: 1.2rem;
  text-align: center;
}

.screen {
  min-height: 105px;
  margin-bottom: 18px;
  padding: 16px;
  overflow: hidden;
  border-radius: 16px;
  background: #100f18;
  text-align: right;
}

.expression {
  min-height: 24px;
  color: #aaa2bb;
  font-size: 1rem;
  overflow-wrap: anywhere;
}

.display {
  margin-top: 8px;
  font-size: 2.4rem;
  font-weight: bold;
  overflow-wrap: anywhere;
}

.buttons {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
}

button {
  min-height: 58px;
  border: 0;
  border-radius: 14px;
  background: #302d40;
  color: #f5f1ff;
  font-size: 1.15rem;
  cursor: pointer;
  transition: transform 0.1s, background 0.2s;
}

button:hover {
  background: #454057;
}

button:active {
  transform: scale(0.95);
}

button.utility {
  background: #49334f;
  color: #ffd1e8;
}

button.operator {
  background: #382b55;
  color: #d6baff;
}

button.equals {
  grid-row: span 2;
  background: #9b5cff;
  color: white;
  font-size: 1.5rem;
}

button.equals:hover {
  background: #ad79ff;
}

button.zero {
  grid-column: span 2;
}
```

### `script.js`

```javascript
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

  if (!/^[0-9+\-*/.]+$/.test(expression)) {
    errorMessage = "Invalid input";
    return;
  }

  try {
    const result = Function(
      '"use strict"; return (' + expression + ')'
    )();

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
```



## OUTPUT
![alt text](<screenshot/Screenshot 2026-12-06 135338.png>)


## RESULT

Thus, a JavaScript-based calculator was successfully designed and developed to perform basic arithmetic operations using HTML, CSS, and JavaScript.

