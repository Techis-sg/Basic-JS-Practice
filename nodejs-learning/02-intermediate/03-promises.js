/**
 * THEORY
 * - A Promise represents a value that may be available now, later, or never.
 * - States: pending, fulfilled (resolved), rejected.
 * - `.then(onFulfilled, onRejected)` handles success/error.
 * - `.catch(onRejected)` handles errors.
 * - `.finally(callback)` runs regardless of outcome.
 * - Chain promises for sequential async operations.
 *
 * Run: node 03-promises.js
 */

// TASK
// 1. Create a function `delay(ms)` that returns a Promise resolving after `ms` milliseconds.
// 2. Chain promises:
//    - Start with `delay(500)` logging "First"
//    - Then `delay(500)` logging "Second"
//    - Then `delay(500)` logging "Third"
// 3. Create a function `readFilePromise(path)` that wraps `fs.readFile` in a Promise.
// 4. Use `.then()` and `.catch()` to read `package.json` and log its contents.
// 5. Use `.finally()` to log "Operation complete" regardless of success/error.
// 6. Trigger an error by trying to read a non-existent file and handle it with `.catch()`.
//
// Hints:
// - `new Promise((resolve, reject) => { setTimeout(() => resolve(), ms) })`
// - `fs.readFile` in promise: `new Promise((resolve, reject) => { fs.readFile(path, 'utf8', (err, data) => err ? reject(err) : resolve(data)); })`
//
// Expected output:
// ```
// First
// Second
// Third
// { name: '...', ... }
// Operation complete
// Error: ENOENT: no such file or directory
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
 * 1. What are the three states of a Promise?
 * 2. How do you handle errors in a Promise chain?
 * 3. What does `.finally()` do?
 *
 * MCQs
 * 1. Promise states:
 *    A) start/stop/pause  B) pending/fulfilled/rejected  C) open/close/wait  D) none
 * 2. `.catch()` handles:
 *    A) success  B) errors  C) finally  D) all
 * 3. `.finally()` runs:
 *    A) only on success  B) only on error  C) always  D) never
 */
