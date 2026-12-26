import test from 'node:test';
import assert from 'node:assert/strict';
import { pick } from '../src/pick.js';

const user = {
    name: 'Alex',
    mail: 'alex@mail.com',
    id: 42,
    role: 'user'
}

test('pick only select existent properties in the object', () => {
    assert.deepEqual(pick(user, ['mail', 'id', 'role']), {mail: 'alex@mail.com', id: 42, role: 'user'});
});

test('pick ignores inexistent properties in the object', () => {
    assert.deepEqual(pick(user, ['gmail', 'ID', 'Role']), {});
});

test("pick does'nt take inherited properties", () => {
    assert.deepEqual(pick(user, ['toString']), {});
});

test('pick throws a TypeError for invalid arguments', () => {
    assert.throws(() => {pick(null, ['mail', 'id'])}, TypeError);
    assert.throws(() => {pick(user, undefined)}, TypeError);
});