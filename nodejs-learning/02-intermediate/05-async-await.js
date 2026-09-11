/**
 * THEORY
 * - `async/await` is syntactic sugar over Promises, making async code look synchronous.
 * - `async` function always returns a Promise.
 * - `await` pauses execution inside an async function until the Promise settles.
 * - Use `try/catch` for error handling with async/await.
 * - `await` can only be used inside `async` functions (or at top level in modules).
 * - Parallel execution: use `Promise.all()` with `await`.
 *
 * Run: node 05-async-await.js
 */

// TASK
// 1. Create an async function `waitAndLog(ms, message)` that awaits `delay(ms)` then logs `message`.
// 2. Use `await` to run three waits sequentially and log the total time taken.
// 3. Use `await Promise.all()` to run three waits in parallel and log the total time.
// 4. Create an async function `safeReadFile(path)` that uses try/catch to read a file.
// 5. Try reading a non-existent file with `safeReadFile` and log the error.
// 6. Create an async function that demonstrates `finally` with async operations.
//
// Hints:
// - Sequential: `await delay1; await delay2; await delay3;`
// - Parallel: `await Promise.all([delay1, delay2, delay3]);`
// - Use `Date.now()` to measure elapsed time.
//
// Expected output:
// ```
// Sequential: First, Second, Third (total ~1500ms)
// Parallel: First, Second, Third (total ~500ms)
// File contents: ...
// Error message: ENOENT...
// Finally block executed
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
 * 1. What does `async` do to a function?
 * 2. How do you handle errors with async/await?
 * 3. What is the difference between sequential and parallel await?
 *
 * MCQs
 * 1. `async` function returns:
 *    A) undefined  B) Promise  C) value  D) error
 * 2. `await` can be used:
 *    A) anywhere  B) only in async functions  C) only in .mjs  D) never
 * 3. For parallel execution use:
 *    A) multiple await  B) Promise.all with await  C) setTimeout  D) sync code
 */
