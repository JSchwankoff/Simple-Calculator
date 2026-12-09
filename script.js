
const calc = {
    add(a, b) {
        return Number(a) + Number(b);
    },

    subtract(a, b) {
        return a - b;
    },

    multiply(a, b) {
        return a * b;
    },

    divide(a, b) {
        if (b === 0) {
            return "error";
        } else {
            return a / b;
        }
    }
};

let digitOne = "";
let digitTwo = "";
let operator = "";
let operators = ['+', '−', '×', '÷'];

const operate = (num1, operator, num2) => {
    if (operator === '+') {
        return calc.add(num1, num2);
    } else if (operator === '−') {
        return calc.subtract(num1, num2);
    } else if (operator === '×') {
        return calc.multiply(num1, num2);
    } else if (operator === '÷') {
        return calc.divide(num1, num2);
    };
};

const clear = () => {
    digitOne = "";
    digitTwo = "";
    operator = "";
};

const formatResult = (num) => {
    let maxChars = 12;
    const formatted = num.toLocaleString("en-US", { maximumFractionDigits: 8 });
    const tooLong = formatted.length > maxChars;
    const tooSmall = formatted === "0" && num !== 0;

    if (tooLong || tooSmall) {
        return Number(num.toExponential(5)).toExponential();
    }
    return formatted;
};

const negativePositive = (value) => {
    if (checkIfNum(value)) {
        return value * -1;
    }
};

const display = document.getElementById('screen');

const updateDisplay = {
    add(text) {
        display.textContent += text;
    },
    
    change(text) {
        display.textContent = text;
    }
};

const checkIfNum = (value) => {
    if (Number.isFinite(Number(value))) {
        return true;
    } else {
        return false;
    }
};

const checkAll = (...arg) => {
    return arg.every(v => v !== undefined && v !== null && v !== "" && !Number.isNaN(v));
};

const buttons = document.querySelectorAll('button');
buttons.forEach((button) => {
    button.addEventListener('click', (e) => {
        let value = e.currentTarget.textContent;

        if ((value === "=" || operators.includes(value)) && operator === '÷' && Number(digitTwo) === 0) {
            clear();
            return;
        } else if (value === "=" && !checkAll(digitOne, operator, digitTwo)) {
            clear();
            return;
        };

        if (digitOne && operators.includes(value) && digitTwo === "") {
            operator = value;
            updateDisplay.change(value);
            return;
        } else if (value === '=' || (checkAll(digitOne, operator, digitTwo) && operators.includes(value))) {
            let result = operate(digitOne, operator, digitTwo);
            updateDisplay.change(formatResult(result));
            digitOne = result;
            digitTwo = "";
            if (operators.includes(value)) {
                operator = value;
            } else {
                operator = "=";
            }
            return;
        } else if (value === 'Clear') {
            display.textContent = "0";
            clear();
            return;
        };

        if (value === "+/-") {
            if (digitOne && operator === "") {
                digitOne = negativePositive(digitOne);
                updateDisplay.change(digitOne);
            } else if (checkAll(digitOne, digitTwo)) {
                digitTwo = negativePositive(digitTwo);
                updateDisplay.change(digitTwo);
            }
            return;
        }

        if (digitOne === "" || operator === "=") {
            clear();
            if (checkIfNum(value)) {
                digitOne += value;
                updateDisplay.change(value);
            } else if (value === ".") {
                digitOne = "0.";
                updateDisplay.change(digitOne);
            }
            return;
        } else if (digitOne && operator === "") {
            if (value === "." && digitOne.includes(".")) {
                return;
            } else if (checkIfNum(value) || value === ".") {
                digitOne += value;
                updateDisplay.add(value);
                return;
            }
        } else if (checkAll(digitOne, operator) && digitTwo === "") {
            if (operators.some((str) => display.textContent.includes(str))) {
                display.textContent = "";
            }

            if (checkIfNum(value)) {
                digitTwo += value;
                updateDisplay.change(value);
            } else if (value === ".") {
                digitTwo = "0.";
                updateDisplay.change(digitTwo);
            }
            return;
        } else if (checkAll(digitOne, operator, digitTwo)) {
            if (value === "." && digitTwo.includes(".")) {
                return;
            } else if (checkIfNum(value) || value === ".") {
                digitTwo += value;
                updateDisplay.add(value);
                return;
            }
        };
    });
});

const colors = ['lightgrey', 'grey', 'rgb(68, 114, 214)', 'rgb(159, 89, 199)', 'rgb(58, 168, 117)'];
let index = 1;

const colorBtn = document.getElementById('color');
const calculatorBody = document.getElementById('calculator');
colorBtn.addEventListener('click', () => {
    calculatorBody.style.background = colors[index];
    index = (index + 1) % colors.length;
});
