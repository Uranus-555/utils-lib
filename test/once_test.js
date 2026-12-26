import { once } from '../src/once.js';

function sum(a, b) {
    return a + b;
}

const onceFn = once(sum);

console.log(onceFn(5, 10));
console.log(onceFn(5, 1));
console.log(onceFn(5, 5));