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
const divide = (a, b) => a / b;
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

operate('x', 4, 6);
operate('+', 5, 6);
operate('-', 6, 9);

