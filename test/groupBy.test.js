import test from 'node:test';
import assert from 'assert/strict';
import { groupBy } from '../src/groupBy.js';

test('groupBy handles multiple groups', () => {
    assert.deepEqual(groupBy(
        [
            { name: 'Arthur', role: 'Admin' },
            { name: 'Alex', role: 'User' },
            { name: 'Jack', role: 'User' }
        ],
        'role'
    ), {
        Admin: [{ name: 'Arthur', role: 'Admin' }],
        User: [{ name: 'Alex', role: 'User' }, { name: 'Jack', role: 'User' }]
    });
});

test('groupBy returns an empty object when array is empty', () => {
    assert.deepEqual(groupBy([], 'role'), {});
});