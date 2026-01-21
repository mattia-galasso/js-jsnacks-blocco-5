const numbers = [2, 8, 4, 7, 2, 87];

console.table(numbers);
console.log(`
    "⬆️ Numbers Array ⬆️"
    `);

// Crea un nuovo array in cui tutti i numeri siano incrementati di 1
const increasedNumbers = numbers.map((number) => number + 1);

console.log(`
    "⬇️ Increased Numbers Array ⬇️"
    `);
console.table(increasedNumbers);
// Risultato: [3, 9, 5, 8, 3, 88]
