import test from 'node:test';
import assert from 'node:assert/strict';
import { unique } from '../src/unique.js';

test('unique removes duplicate NaN values', () => {
    assert.deepEqual(
        unique([NaN, NaN, 1, 2]),
        [NaN, 1, 2]
    );
});

test('unique returns an empty array when input is empty', () => {
    assert.deepEqual(unique([]), []);
});

test('unique throws TypeError when input is not an array', () => {
    assert.throws(
        () => unique('hello'),
        TypeError
    );
});

test('unique does not mutate the original array', () => {
    const original = [1, 2, 2, 3];

    unique(original);

    assert.deepEqual(original, [1, 2, 2, 3]);
});