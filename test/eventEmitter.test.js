import test from 'node:test';
import assert from 'node:assert/strict';
import { EventEmitter } from '../src/eventEmitter.js';

// test('on registers an event listener', () => {
//     const emitter = new eventEmitter();
//     let called = false;

//     emitter.on('login', () => {
//         called = true;
//     });

//     emitter.emit('login');

//     assert.equal(called, true);
// });

// test('emit executes all listeners registered for an event', () => {
//     const emitter = new eventEmitter();
//     const results = [];

//     emitter.on('login', () => results.push('welcome'));
//     emitter.on('login', () => results.push('log'));

//     emitter.emit('login');

//     assert.deepEqual(results, ['welcome', 'log']);
// });

// test('emit passes arguments to listeners', () => {
//     const emitter = new eventEmitter();
//     let result;

//     emitter.on('greet', name => {
//         result = `Hello ${name}`;
//     });

//     emitter.emit('greet', 'Alex');

//     assert.equal(result, 'Hello Alex');
// });

// test('off removes a specific listener', () => {
//     const emitter = new eventEmitter();
//     let count = 0;

//     const listener = () => count++;

//     emitter.on('click', listener);
//     emitter.off('click', listener);
//     emitter.emit('click');

//     assert.equal(count, 0);
// });

// test('emit does nothing when the event does not exist', () => {
//     const emitter = new eventEmitter();

//     assert.doesNotThrow(() => {
//         emitter.emit('unknown');
//     });
// });

// test('off does nothing when the event does not exist', () => {
//     const emitter = new eventEmitter();

//     assert.doesNotThrow(() => {
//         emitter.off('unknown', () => {});
//     });
// });

test('add event and listener', () => {
    const emitter = new EventEmitter();

    emitter.on("onclick", () => "Clicked");

    assert.ok(emitter.events.get("onclick").length === 1);
});

test('remove event and listener', () => {
    const emitter = new EventEmitter();

    const listener = () => "Clicked";

    emitter.on("onclick", listener);
    emitter.off("onclick", listener);

    assert.ok(!emitter.events.has("onclick"));
});