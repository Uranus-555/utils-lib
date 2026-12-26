export function memoized(fn) {
    if (typeof fn !== 'function') {
        throw new TypeError('Expected a Function');
    }

    const cache = new Map();

    return function(...args) {
        const key = JSON.stringify(args);

        if (cache.has(key)) {
            console.log('Cached Value');
            return cache.get(key);
        }

        console.log('Calculating...');

        const result = fn(...args);
        cache.set(key, result);

        console.log('CACHE: ', cache);
        
        return result;
    }
}