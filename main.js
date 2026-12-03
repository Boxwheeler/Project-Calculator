const digits = [
    [7, 8, 9, '*'],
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