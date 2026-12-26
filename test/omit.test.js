
import test from 'node:test';
import assert from 'node:assert/strict';
import { omit } from '../src/omit.js';

const user = {
    name: 'Alex',
    email: 'alex@mail.com',
    password: '123456',
    age: 28,
    role: 'admin'
};

test('omit excludes specified properties', () => {
    assert.deepEqual(
        omit(user, ['password', 'email']),
        { name: 'Alex', age: 28, role: 'admin' }
    );
});

test('omit ignores properties that do not exist', () => {
    assert.deepEqual(
        omit(user, ['unknown', 'address']),
        user
    );
});

test('omit does not copy inherited properties', () => {
    const result = omit(user, []);
    assert.equal(Object.hasOwn(result, 'toString'), false);
});

test('omit throws TypeError for invalid arguments', () => {
    assert.throws(() => omit(null, ['name']), TypeError);
    assert.throws(() => omit([], ['name']), TypeError);
    assert.throws(() => omit('Alex', ['name']), TypeError);
    assert.throws(() => omit(42, ['name']), TypeError);
    assert.throws(() => omit(user, undefined), TypeError);
});

test('omit does not mutate the original object', () => {
    const original = { name: 'Alex', password: '123456' };

    omit(original, ['password']);

    assert.deepEqual(original, { name: 'Alex', password: '123456' });
});

test('omit returns a new object', () => {
    const result = omit(user, ['password']);

    assert.notStrictEqual(result, user);
});
