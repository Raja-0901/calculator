// Basic operations
function add(a, b) { return a + b; }
function subtract(a, b) { return a - b; }
function multiply(a, b) { return a * b; }
function divide(a, b) {
    if (b === 0) return "😅 Cannot divide by 0!";
    return a / b;
}

// Operate function
function operate(op, a, b) {
    a = Number(a);
    b = Number(b);

    if (op === '+') return add(a, b);
    if (op === '-') return subtract(a, b);
    if (op === '*') return multiply(a, b);
    if (op === '/') return divide(a, b);
}

// Variables
let firstNumber = '';
let secondNumber = '';
let operator = null;
let shouldResetDisplay = false;

const display = document.getElementById("display");

// Update display
function updateDisplay(value) {
    display.textContent = value;
}

// Append number
function appendNumber(num) {
    if (display.textContent === "0" || shouldResetDisplay) {
        updateDisplay(num);
        shouldResetDisplay = false;
    } else {
        updateDisplay(display.textContent + num);
    }
}

// Add decimal
function appendDot() {
    if (shouldResetDisplay) {
        updateDisplay("0.");
        shouldResetDisplay = false;
        return;
    }
    if (!display.textContent.includes(".")) {
        updateDisplay(display.textContent + ".");
    }
}

// Set operator
function setOperator(op) {
    if (operator !== null) equals();

    firstNumber = display.textContent;
    operator = op;
    shouldResetDisplay = true;
}

// Equals
function equals() {
    if (operator === null || shouldResetDisplay) return;

    secondNumber = display.textContent;

    let result = operate(operator, firstNumber, secondNumber);

    if (typeof result === "string") {
        updateDisplay(result);
    } else {
        result = Math.round(result * 1000) / 1000; // round decimals
        updateDisplay(result);
    }

    operator = null;
    shouldResetDisplay = true;
}

// Clear
function clearDisplay() {
    firstNumber = '';
    secondNumber = '';
    operator = null;
    updateDisplay("0");
}

// Backspace
function backspace() {
    let current = display.textContent;
    if (current.length > 1) {
        updateDisplay(current.slice(0, -1));
    } else {
        updateDisplay("0");
    }
}