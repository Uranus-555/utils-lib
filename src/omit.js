/**
 * Creates a new object excluding the specified properties.
 *
 * @param {Object} user - The source object.
 * @param {string[]} userData - The property names to exclude.
 * @returns {Object} A new object without the specified properties.
 * @throws {TypeError} If the arguments have invalid types.
 */

export function omit(user, userData) {
    if (user === null || Array.isArray(user) || typeof user !== 'object') {
        throw new TypeError('Expected an object');
    }
    if (!Array.isArray(userData)) {
        throw new TypeError('Expected an array');
    }

    const response = {...user};
    userData.forEach(data => delete response[data]);

    return response;
}

const user = {
    name: 'Alex',
    mail: 'alex@mail.com',
    id: 42,
    role: 'user'
}

console.log(omit(user, ['mail', 'id', 'role']));