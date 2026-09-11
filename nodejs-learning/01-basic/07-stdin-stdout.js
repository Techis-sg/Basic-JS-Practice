/**
 * THEORY
 * - `process.stdin` is a readable stream for standard input.
 * - `process.stdout` is a writable stream for standard output.
 * - `process.stderr` is a writable stream for standard error.
 * - Streams emit events like 'data', 'end', 'error'.
 * - Alternative: use the `readline` module for easier line-based input.
 *
 * Run: node 07-stdin-stdout.js
 */

// TASK
// 1. Prompt the user for their name using `readline`.
// 2. When the user enters their name and presses Enter, log a greeting.
// 3. If the user presses Ctrl+C or enters empty input, log "Goodbye!" and exit gracefully.
//
// Hints:
// - Use `readline.createInterface({ input: process.stdin, output: process.stdout })`.
// - Use `rl.question(prompt, callback)` to ask for input.
// - Call `rl.close()` when done.
// - Listen for `SIGINT` (Ctrl+C) on `process`.
//
// Expected interaction:
// ```
// What is your name? Alice
// Hello, Alice!
// Goodbye!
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
 * 1. What are stdin, stdout, and stderr?
 * 2. How do you read user input in Node.js?
 * 3. What is a readable stream?
 *
 * MCQs
 * 1. `process.stdin` is a:
 *    A) writable stream  B) readable stream  C) duplex stream  D) transform stream
 * 2. Which module helps with line-based input?
 *    A) fs  B) http  C) readline  D) stream
 * 3. `rl.close()`:
 *    A) Closes the interface  B) Closes stdin  C) Exits process  D) None
 */
