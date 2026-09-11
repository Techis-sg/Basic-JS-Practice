/**
 * THEORY
 * - `process` is a global object providing info/control over the current Node process.
 * - Common properties: `process.argv`, `process.env`, `process.cwd()`, `process.platform`, `process.arch`, `process.version`.
 * - Common methods: `process.exit()`, `process.nextTick()`.
 * - `process.env` is an object containing user environment variables.
 *
 * Run: node 05-process-object.js
 */

// TASK
// 1. Log the current working directory using `process.cwd()`.
// 2. Log the platform and architecture using `process.platform` and `process.arch`.
// 3. Log all environment variables as key-value pairs (hint: `Object.entries(process.env)`).
// 4. Log only the `PATH` environment variable.
// 5. Set a custom environment variable `MY_NODE_VAR=hello` and log it.
// 6. Use `process.nextTick()` to schedule a callback that logs "Next tick!".
//
// Hints:
// - On Windows, set env var inline like: `$env:MY_NODE_VAR="hello"` then run `node 05-process-object.js`.
// - `process.nextTick()` runs after the current operation but before the event loop continues.
//
// Expected output:
// ```
// CWD: D:\Code\Nodejs_Practice\nodejs-learning\01-basic
// Platform: win32
// Architecture: x64
// PATH: C:\Windows\...
// MY_NODE_VAR: hello
// Next tick!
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
 * 1. What is `process.env`?
 * 2. What does `process.cwd()` return?
 * 3. How is `process.nextTick()` different from `setImmediate()`?
 *
 * MCQs
 * 1. `process.cwd()` returns:
 *    A) current file dir  B) current working directory  C) current web dir  D) None
 * 2. `process.env` is:
 *    A) array  B) object  C) string  D) function
 * 3. `process.nextTick()` callbacks run:
 *    A) immediately  B) after I/O  C) before event loop continues  D) never
 */
