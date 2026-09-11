/**
 * THEORY
 * - Buffer class handles binary data in Node.js.
 * - Buffers are used for file I/O, TCP streams, etc.
 * - `Buffer.from(string, encoding)` creates buffer from string.
 * - `Buffer.alloc(size)` creates buffer of specified size filled with zeros.
 * - Common encodings: 'utf8', 'ascii', 'base64', 'hex', 'binary'.
 * - `buffer.toString(encoding)` converts buffer to string.
 * - Buffer methods: `length`, `slice()`, `copy()`, `concat()`, `fill()`.
 *
 * Run: node 01-buffers.js
 */

// TASK
// 1. Create a buffer from "Hello Buffer" using `Buffer.from()` and log it.
// 2. Convert the buffer to a string using `.toString()` and log it.
// 3. Create a 10-byte buffer using `Buffer.alloc(10)` and log its contents (will be zeros).
// 4. Create a buffer from a base64 string and decode it.
// 5. Demonstrate `Buffer.concat()` by concatenating two buffers.
// 6. Write a string to a file using `fs.writeFile` with a Buffer.
// 7. Read the file back using `fs.readFile` (returns Buffer) and convert to string.
// 8. Demonstrate `buffer.slice()` to get a sub-buffer.
// 9. Log buffer length and byte length of "Hello" in different encodings.
//
// Hints:
// - `Buffer.from('Hello', 'utf8')`
// - `Buffer.from('SGVsbG8=', 'base64')` decodes to "Hello"
// - `Buffer.concat([buf1, buf2])`
// - `buf.toString('hex')` shows hex representation
//
// Expected output:
// ```
// Buffer: <Buffer 48 65 6c 6c 6f 20 42 75 66 66 65 72>
// String: Hello Buffer
// Allocated: <Buffer 00 00 00 00 00 00 00 00 00 00>
// Base64 decoded: Hello
// Concatenated: Hello World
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
 * 1. What is a Buffer in Node.js?
 * 2. When would you use Buffer.alloc vs Buffer.from?
 * 3. What is the default encoding for Buffer.toString()?
 *
 * MCQs
 * 1. Buffer is used for:
 *    A) HTML  B) binary data  C) JSON  D) CSS
 * 2. `Buffer.from('Hello')` creates a buffer from:
 *    A) number  B) string  C) array  D) object
 * 3. To decode base64:
 *    A) Buffer.alloc  B) Buffer.from(str, 'base64')  C) Buffer.decode  D) Buffer.parse
 */
