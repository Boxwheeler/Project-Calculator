const expressionEl = document.querySelector('.expression');
const resultEl =  document.querySelector('.result');
const btnEl = document.querySelector('.buttons');

let firstNumber = null;
let secondNumber = null;
let current = '';
let operator = null;

function inputDigit(digit) {
    current += digit;
    resultEl.textContent = current;
}

function chooseOperator(nextOperator) {
    if (current === '' && firstNumber === null) return;
    if (current !== '') {
        firstNumber = operator ? operate(operator, firstNumber, Number(current)) : Number(current);

        resultEl.textContent = firstNumber;
        current = '';
    }

    operator = nextOperator;
    expressionEl.textContent = `${firstNumber} ${operator}`;

}

btnEl.addEventListener()


const digits = [
    [7, 8, 9, 'x'],
    [4, 5, 6, '-'],
    [1, 2, 3, '+']
];

digits.forEach((row, i) => {
    const rowEl = document.getElementById(`row-${i + 2}`);
    row.forEach(val => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.textContent = val;
        rowEl.appendChild(btn);
    });
});


const add = (a, b) => a + b;
const subtract = (a, b) => a - b;
const divide = (a, b) => (b === 0 ? "TETOT! Kena jebakan 0, coba lagi" : a / b);
const multiply = (a, b) => a * b;

const operations = {
    '+': add,
    '-': subtract,
    'x': multiply,
    '÷': divide, 
};

function operate(operator, a, b) {
    const operation = operations[operator];

    if(!operation) {
        return null;
    }

    return operation(a, b);
}



