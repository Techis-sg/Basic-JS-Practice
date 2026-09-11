/**
 * THEORY
 * - JavaScript is single-threaded but uses an event loop to handle async operations.
 * - Synchronous code blocks the event loop; async code doesn't.
 * - Blocking: waiting for I/O before continuing. Non-blocking: continue and handle result later.
 * - Callbacks, Promises, and async/await are patterns for async code.
 * - Node.js APIs are mostly async (non-blocking) by default.
 *
 * Run: node 01-async-intro.js
 */

// TASK
// 1. Log "Start" at the beginning.
// 2. Use `setTimeout` with 1000ms to log "After 1 second" (async).
// 3. Log "End" immediately after the setTimeout.
// 4. Use `fs.readFileSync` to read a file and log "Sync read done".
// 5. Use `fs.readFile` (async) to read the same file and log "Async read done" in the callback.
// 6. Log the difference between blocking and non-blocking in comments.
//
// Hints:
// - `setTimeout(() => console.log('...'), 1000)`
// - `fs.readFile(filePath, 'utf8', (err, data) => { ... })`
// - Sync operations block; async operations don't.
//
// Expected output:
// ```
// Start
// End
// Sync read done
// After 1 second
// Async read done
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
 * 1. What is the event loop?
 * 2. What is the difference between blocking and non-blocking code?
 * 3. Why is async important in Node.js?
 *
 * MCQs
 * 1. Node.js is:
 *    A) multi-threaded  B) single-threaded with event loop  C) synchronous  D) blocking
 * 2. `setTimeout` is:
 *    A) sync  B) async  C) blocking  D) immediate
 * 3. Non-blocking means:
 *    A) waits for I/O  B) continues without waiting  C) uses multiple threads  D) crashes
 */
