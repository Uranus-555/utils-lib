
import test from 'node:test';
import assert from 'node:assert/strict';
import { deepClone } from '../src/deepClone.js';

test('deepClone copies primitive values', () => {
    assert.equal(deepClone('Alex'), 'Alex');
    assert.equal(deepClone(42), 42);
    assert.equal(deepClone(true), true);
    assert.equal(deepClone(null), null);
    assert.equal(deepClone(undefined), undefined);
});

test('deepClone creates a new object', () => {
    const original = { name: 'Alex', age: 28 };
    const copy = deepClone(original);

    assert.deepEqual(copy, original);
    assert.notStrictEqual(copy, original);
});

test('deepClone creates independent nested objects', () => {
    const original = {
        address: {
            city: 'New York',
            coordinates: {
                x: 25055,
                y: 78889
            }
        }
    };

    const copy = deepClone(original);

    assert.notStrictEqual(copy.address, original.address);
    assert.notStrictEqual(
        copy.address.coordinates,
        original.address.coordinates
    );

    copy.address.coordinates.x = 100;

    assert.equal(original.address.coordinates.x, 25055);
});

test('deepClone creates an independent array', () => {
    const original = {
        hobbies: ['coding', 'reading']
    };

    const copy = deepClone(original);

    assert.deepEqual(copy, original);
    assert.notStrictEqual(copy.hobbies, original.hobbies);

    copy.hobbies.push('gaming');

    assert.deepEqual(original.hobbies, ['coding', 'reading']);
});

test('deepClone preserves the original object', () => {
    const original = {
        name: 'Alex',
        address: {
            city: 'Madrid'
        }
    };

    deepClone(original);

    assert.deepEqual(original, {
        name: 'Alex',
        address: {
            city: 'Madrid'
        }
    });
});

test('deepClone copies only own enumerable properties', () => {
    const prototype = { inherited: true };
    const original = Object.assign(
        Object.create(prototype),
        { name: 'Alex' }
    );

    const copy = deepClone(original);

    assert.equal(Object.hasOwn(copy, 'name'), true);
    assert.equal(Object.hasOwn(copy, 'inherited'), false);
});
