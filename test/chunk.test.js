import assert from 'node:assert/strict';
import test from 'node:test';
import { chunk } from "../src/chunk.js";

test('chunk divides an array into equal-sized groups', () => {
    assert.deepEqual(chunk([1, 2, 3, 4], 2), [[1, 2], [3, 4]]);
});

test('chunk handles an incomplete final group', () => {
    assert.deepEqual(chunk([1, 2, 3, 4, 5], 2), [[1, 2], [3, 4], [5]]);
});

test('chunk returns an empty array when array is empty', () => {
    assert.deepEqual(chunk([], 5), []);
});

test('chunk preserves undefined values', () => {
    assert.deepEqual(chunk(
        [1, undefined, 3, 4, 5, undefined, 7, 8, undefined, undefined], 5),
        [[1, undefined, 3, 4, 5], [undefined, 7, 8, undefined, undefined]]
    );
});

test('chunk handles divisions greater than array length', () => {
    assert.deepEqual(chunk([1, 2, 3, 4, 5], 10), [[1, 2, 3, 4, 5]]);
});

test('chunk throws RangeError for invalid divisions', () => {
    assert.throws(() => {chunk([1, 2, 3, 4, 5], -2), TypeError});
});

test('chunk throws a TypeError when input is not an array', () => {
    assert.throws(() => {chunk('Hello', 5)});
})