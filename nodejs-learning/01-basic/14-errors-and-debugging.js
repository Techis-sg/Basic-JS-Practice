/**
 * THEORY
 * - Errors in JS are objects. Common types: `Error`, `TypeError`, `ReferenceError`, `RangeError`, `SyntaxError`.
 * - Create custom errors with `new Error('message')`.
 * - Use `try/catch/finally` for synchronous error handling.
 * - `console.error()` prints to stderr.
 * - Use `debugger` statement or `node --inspect` for debugging.
 * - Stack traces show where the error occurred.
 *
 * Run: node 14-errors-and-debugging.js
 */

// TASK
// 1. Create a function `divide(a, b)` that throws a `TypeError` if either argument is not a number.
// 2. Create a function `safeDivide(a, b)` that wraps `divide()` in try/catch and returns:
//    - The result if successful
//    - An error message string if an error occurs
// 3. Demonstrate a custom error by creating `class ValidationError extends Error`.
// 4. Use `console.error()` to log an error message.
// 5. Trigger a `ReferenceError` in try/catch and log the error message and stack.
// 6. Log the difference between `console.log()`, `console.warn()`, and `console.error()`.
//
// Hints:
// - `throw new TypeError('...')`
// - `class ValidationError extends Error { constructor(msg) { super(msg); this.name = 'ValidationError'; } }`
// - Access error message via `err.message`, stack via `err.stack`.
//
// Expected output:
// ```
// Division: 5
// Error: Invalid input
// Custom error: ...
// Error message: ...
// Stack: ...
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
 * 1. What is the purpose of try/catch?
 * 2. How do you create a custom error in JavaScript?
 * 3. What is the difference between console.log and console.error?
 *
 * MCQs
 * 1. Which keyword throws an error?
 *    A) throw  B) catch  C) try  D) error
 * 2. `console.error()` writes to:
 *    A) stdout  B) stderr  C) stdin  D) file
 * 3. To create a custom error:
 *    A) new Error  B) class extends Error  C) throw Error  D) error.create
 */
