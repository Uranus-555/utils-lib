export function once(fn) {
    if (typeof fn !== 'function') {
        throw new TypeError('Expected a Function');
    }

    let called = false;
    let result;

    return function(...args) {
        if (!called) {
            result = fn(...args);
            called = true;
            return result;
        }
        return undefined;
    }
}