/**
 * THEORY
 * - `EventEmitter` is a class for handling events in Node.js.
 * - `on(event, listener)`: register a listener.
 * - `once(event, listener)`: register a one-time listener.
 * - `emit(event, ...args)`: trigger an event.
 * - `off(event, listener)` or `removeListener(event, listener)`: remove a listener.
 * - `removeAllListeners(event)`: remove all listeners for an event.
 * - Error handling: always listen for 'error' events, or use try/catch with async emitter.
 *
 * Run: node 08-event-emitter.js
 */

// TASK
// 1. Create an `EventEmitter` instance.
// 2. Register listeners for 'message' event that log received messages.
// 3. Register a `once` listener for 'greet' that logs "Greeted once!".
// 4. Emit 'greet' twice and observe that the once listener only fires once.
// 5. Emit 'message' with different data and show multiple listeners receiving it.
// 6. Handle an 'error' event by logging it.
// 7. Emit an 'error' without a listener and show the unhandled error behavior.
// 8. Remove a listener and show it no longer fires.
// 9. Create a custom event emitter class extending `EventEmitter`.
//
// Hints:
// - `const EventEmitter = require('events');`
// - `const emitter = new EventEmitter();`
// - `emitter.on('event', handler);`
// - `emitter.once('event', handler);`
// - `emitter.emit('event', data);`
// - `emitter.off('event', handler);`
//
// Expected output:
// ```
// Greeted once!
// Message 1: Hello
// Message 2: World
// Error: Something went wrong
// Unhandled error: ...
// Removed listener won't fire
// ```

// ============================================================
// WRITE YOUR CODE BELOW
// ============================================================





// ============================================================
// PROGRESS
// [ ] Completed this file
// ============================================================

/**
 * INTERVIEW QUESTIONS
 * 1. What is EventEmitter in Node.js?
 * 2. What is the difference between `on` and `once`?
 * 3. Why is it important to handle 'error' events?
 *
 * MCQs
 * 1. `EventEmitter` is part of:
 *    A) fs  B) events  C) http  D) path
 * 2. `once` listener:
 *    A) fires always  B) fires once then removed  C) never fires  D) fires on error
 * 3. Unhandled 'error' event causes:
 *    A) nothing  B) process crash  C) warning  D) log
 */
