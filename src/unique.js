export function unique(array) {
    if (!Array.isArray(array)) {
        throw new TypeError('Expected an Array');
    }

    return [...new Set(array)];;
}