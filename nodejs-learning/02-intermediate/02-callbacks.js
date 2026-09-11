/**
 * THEORY
 * - A callback is a function passed to another function to be called later.
 * - Node.js uses callbacks for async operations: `fs.readFile(path, (err, data) => { ... })`.
 * - Error-first callbacks: first argument is `err`, second is `result`.
 * - Callback hell: deeply nested callbacks that are hard to read and maintain.
 * - Solutions: Promises, async/await, modularization.
 *
 * Run: node 02-callbacks.js
 */

// TASK
// 1. Create a function `readFileCallback(path, callback)` that reads a file and calls `callback(err, data)`.
// 2. Use it to read `package.json` (if exists) and log the project name.
// 3. Create nested callbacks to:
//    - Read file1.txt
//    - Then read file2.txt
//    - Then log "Both files read"
// 4. Refactor the nested callbacks to demonstrate "callback hell".
// 5. Log why callback hell is a problem.
//
// Hints:
// - `fs.readFile(filePath, 'utf8', (err, data) => { if (err) throw err; ... })`
// - Nest callbacks inside each other to show the pyramid of doom.
//
// Expected output:
// ```
// Project name: nodejs-learning
// File1 content: ...
// File2 content: ...
// Both files read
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
 * 1. What is a callback in Node.js?
 * 2. What is "callback hell"?
 * 3. What is an error-first callback?
 *
 * MCQs
 * 1. Callback hell is caused by:
 *    A) too many files  B) deeply nested callbacks  C) sync code  D) promises
 * 2. Error-first callbacks pass error as:
 *    A) second arg  B) first arg  C) last arg  D) property
 * 3. To avoid callback hell, use:
 *    A) more callbacks  B) Promises/async-await  C) setTimeout  D) sync code
 */
