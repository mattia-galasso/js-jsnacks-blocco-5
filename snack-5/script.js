const nums = [2, 8, 4, 7, 12, 87];

console.table(nums);
console.log(`
    "⬆️ Nums Array ⬆️"
    `);
// Crea un array a partire dall'array nums, che abbia solo i numeri pari
const evenNumbers = nums.filter((num) => num % 2 === 0);

console.log(`
    "⬇️ Even Numbers Array ⬇️"
    `);
console.table(evenNumbers);
// Risultato: [2, 8, 4, 12]
