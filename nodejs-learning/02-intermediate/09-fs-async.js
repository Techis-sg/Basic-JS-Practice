/**
 * THEORY
 * - `fs` module has both callback-based and Promise-based APIs.
 * - `fs.readFile(path, options, callback)` - async with callback.
 * - `fs.promises.readFile(path, options)` - returns Promise.
 * - `fs.createReadStream(path)` - creates a readable stream for large files.
 * - Streams process data in chunks, not all at once (memory efficient).
 * - Common options: `{ encoding: 'utf8', flag: 'r' }`.
 *
 * Run: node 09-fs-async.js
 */

// TASK
// 1. Use `fs.readFile` with a callback to read `package.json` (if exists) and log its size.
// 2. Use `fs.promises.readFile` to read `package.json` and log the first 100 characters.
// 3. Use `fs.createReadStream` to read `package.json` and log chunks as they arrive.
// 4. Use `fs.writeFile` with a callback to write "Hello async!" to `async-test.txt`.
// 5. Use `fs.promises.writeFile` to write "Hello promises!" to `promises-test.txt`.
// 6. Read both files back and log their contents.
// 7. Delete both test files after reading.
// 8. Handle errors for all file operations using try/catch or callbacks.
//
// Hints:
// - `const stream = fs.createReadStream(path, { encoding: 'utf8' });`
// - `stream.on('data', chunk => console.log(chunk));`
// - `stream.on('end', () => console.log('Done'));`
// - Always handle `error` events on streams.
//
// Expected output:
// ```
// File size: 123 bytes
// First 100 chars: { "name": "nodejs-learning", ...
// Chunk 1: { "name": ...
// Chunk 2: "version": ...
// ...
// Done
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
 * 1. What is the difference between fs.readFile and fs.createReadStream?
 * 2. When would you use streams over readFile?
 * 3. What are the events emitted by a readable stream?
 *
 * MCQs
 * 1. `fs.promises.readFile` returns:
 *    A) buffer  B) Promise  C) stream  D) string
 * 2. `createReadStream` is useful for:
 *    A) small files  B) large files  C) images only  D) binary only
 * 3. Stream events include:
 *    A) data, end, error  B) start, stop  C) open, close  D) read, write
 */
