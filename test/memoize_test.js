import { memoized } from '../src/memoize.js';

function exponential(num) {
    return num * num;
}

const memoizedFn = memoized(exponential);
console.log(memoizedFn(8));
console.log(memoizedFn(7));
console.log(memoizedFn(8));