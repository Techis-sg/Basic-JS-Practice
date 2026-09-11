/**
 * THEORY
 * - Streams process data piece by piece (chunks) instead of loading everything into memory.
 * - Four types: Readable, Writable, Duplex, Transform.
 * - Readable: source of data (e.g., `fs.createReadStream`).
 * - Writable: destination for data (e.g., `fs.createWriteStream`).
 * - Transform: modifies data as it passes through (e.g., zlib compression).
 * - Events: 'data', 'end', 'error', 'finish', 'close'.
 * - `pipeline()` connects streams and handles errors gracefully.
 *
 * Run: node 02-streams-basics.js
 */

// TASK
// 1. Create a readable stream from `package.json` (or any text file).
// 2. Listen for 'data' events and log each chunk's length and content.
// 3. Listen for 'end' event and log "Stream finished".
// 4. Handle 'error' event and log the error.
// 5. Create a writable stream to `stream-output.txt`.
// 6. Pipe the readable stream to the writable stream.
// 7. Close both streams and log completion.
// 8. Read `stream-output.txt` and log its contents.
// 9. Delete `stream-output.txt` after verification.
//
// Hints:
// - `const readStream = fs.createReadStream(path, { encoding: 'utf8' });`
// - `const writeStream = fs.createWriteStream(path);`
// - `readStream.on('data', chunk => console.log(chunk));`
// - `readStream.pipe(writeStream);`
// - Listen for 'finish' on writable stream.
//
// Expected output:
// ```
// Chunk: { "name": "nodejs-learning", ...
// Stream finished
// File written successfully
// File contents: { "name": ...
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
 * 1. What are streams in Node.js?
 * 2. What is the difference between a readable and writable stream?
 * 3. What does `pipe()` do?
 *
 * MCQs
 * 1. Streams process data:
 *    A) all at once  B) in chunks  C) never  D) only on error
 * 2. `createReadStream` returns:
 *    A) writable  B) readable  C) transform  D) duplex
 * 3. `pipe()` connects:
 *    A) two writables  B) readable to writable  C) two readables  D) nothing
 */
