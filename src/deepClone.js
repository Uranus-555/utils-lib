/**
 * Creates a deep copy of an object or array.
 *
 * Primitive values and null are returned directly.
 * Nested objects and arrays are recursively copied.
 *
 * @template T
 * @param {T} value - The value to clone.
 * @returns {T} A deep copy of the provided value.
 */

export function deepClone(value) {
    if (value === null || typeof value !== 'object') {
        return value;
    }

    const response = Array.isArray(value) ? [] : {};

    for (const key of Object.keys(value)) {
        response[key] = deepClone(value[key]);
    }

    return response;
}