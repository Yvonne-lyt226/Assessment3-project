// 14-array-methods.js
let numbers = [1, 2, 3, 4, 5];
 
let doubled = numbers.map(n => n * 2);
let even = numbers.filter(n => n % 2 === 0);
let total = numbers.reduce((sum, n) => sum + n, 0);
 
console.log(doubled);
console.log(even);
console.log(total);
