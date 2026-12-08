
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

let operate = (num1, operator, num2) => {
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

let clear = () => {
    digitOne = "";
    digitTwo = "";
    operator = "";
};

// let formatResult = (num) => {
//     return num.toFixed(10).replace(/\.?0+$/, '');
// }

const display = document.getElementById('screen');

const buttons = document.querySelectorAll('button');
buttons.forEach((button) => {
    button.addEventListener('click', (e) => {
        let value = e.currentTarget.textContent;

        if (digitOne && operators.includes(value)) {
            operator = value;
            display.textContent = value;
        } else if (value === '=') {
            let result = operate(digitOne, operator, digitTwo);
            display.textContent = result;
        }

        if (value === 'Clear') {
            display.textContent = "";
            clear();
        } else if (digitOne === "" || operator === "=") {
            operator = "";
            display.textContent = value;
            if (Number.isFinite(Number(value))) {
                digitOne += value;
            }
        } else if (digitOne && operator === "") {
            digitOne += value;
            display.textContent += value;
        } else if (digitOne && operator && Number.isFinite(Number(value))) {
            if (operators.some((str) => display.textContent.includes(str))) {
                display.textContent = "";
            }
            display.textContent += value;
            digitTwo += value;
        }
    });
});