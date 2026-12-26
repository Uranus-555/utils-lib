export function groupBy(array, key) {
    if (!Array.isArray(array)) {
        throw new TypeError('Expected an Array');
    }

    const response = {};

    for (const element of array) {
        const groupKey = element[key];

        if (groupKey === undefined) {
            continue;
        }

        if (!Object.hasOwn(response, groupKey)) {
            response[groupKey] = [];
        }

        response[groupKey].push(element);
    }

    return response;
}

const array = [
    { name: 'Arthur', role: 'Admin' },
    { name: 'Alex', role: 'User', active: true },
    { name: 'Jack', role: 'User', active: false }
];

console.log(groupBy(array, 'active'));