
const calc = {
    add(a, b) {
        return a + b;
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

let operate = (num1, operator, num2) => {
    if (operator === '%plus;') {
        return calc.add(num1, num2);
    } else if (operator === '&minus;') {
        return calc.subtract(num1, num2);
    } else if (operator === '&times;') {
        return calc.multiply(num1, num2);
    } else if (operator === '&div;') {
        return calc.divide(num1, num2);
    };
};

