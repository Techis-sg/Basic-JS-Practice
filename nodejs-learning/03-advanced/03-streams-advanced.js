/**
 * THEORY
 * - Transform streams modify data as it passes through (readable + writable).
 * - `pipeline(source, transforms..., destination, callback)` connects streams with error handling.
 * - `stream.promises.pipeline()` returns a Promise.
 * - Backpressure: writable stream can signal it's full, readable pauses.
 * - `stream.Readable.from(iterable)` creates readable from iterables.
 * - `stream.finished(stream, callback)` signals when stream is fully done.
 *
 * Run: node 03-streams-advanced.js
 */

// TASK
// 1. Create a Transform stream that converts text to uppercase.
// 2. Use `pipeline` to connect `createReadStream` -> `uppercaseTransform` -> `createWriteStream`.
// 3. Create a Transform stream that adds line numbers to each line.
// 4. Use `stream.promises.pipeline` with async/await.
// 5. Create a readable stream from an array using `Readable.from()`.
// 6. Pipe it through a Transform that adds ">> " prefix to each chunk.
// 7. Collect the result and log it.
// 8. Demonstrate backpressure by creating a slow writable stream.
// 9. Use `stream.finished()` to know when a stream is completely done.
//
// Hints:
// - Transform extends `Transform` from `stream`.
// - Implement `_transform(chunk, encoding, callback)`.
// - `pipeline` automatically handles errors and cleanup.
// - `Readable.from(['a', 'b', 'c'])` creates readable from array.
//
// Expected output:
// ```
// Transformed: HELLO WORLD
// Pipeline completed
// Line numbers: 1: hello, 2: world
// Prefixed: >> a >> b >> c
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
 * 1. What is a Transform stream?
 * 2. What is backpressure in streams?
 * 3. Why is `pipeline` preferred over `pipe()`?
 *
 * MCQs
 * 1. Transform stream is:
 *    A) readable only  B) writable only  C) both  D) neither
 * 2. `pipeline` advantage over `pipe`:
 *    A) faster  B) error handling  C) smaller  D) older
 * 3. Backpressure prevents:
 *    A) memory overflow  B) slow reads  C) fast writes  D) errors
 */
