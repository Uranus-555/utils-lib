/**
 * this function creates a new object containing only the requested properties
 * 
 * @param {Object} user The source object
 * @param {String[]} userData The property names to include
 * @returns {Object} A new object containing the selected properties
 * @throws {TypeError} if the arguments are invalid
 */

export function pick(user, userData) {
    if (user === null || Array.isArray(user) || typeof user !== 'object') {
        throw new TypeError('Expected an object');
    }
    if (!Array.isArray(userData)) {
        throw new TypeError('Expected an array');
    }

    const response = {};
    for (const data of userData) {
        if (Object.hasOwn(user, data)) {
            response[data] = user[data];
        }
    }

    return response;
}

const user = {
    name: 'Alex',
    mail: 'alex@mail.com',
    id: 42,
    role: 'user'
}

console.log(pick(user, ['mail', 'id', 'role']));