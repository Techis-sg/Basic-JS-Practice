/**
 * THEORY
 * - `fs` module provides file system operations.
 * - Common methods: `readFile`, `writeFile`, `appendFile`, `readFileSync`, `writeFileSync`, `existsSync`.
 * - `path` module handles file paths in a cross-platform way.
 * - Common path methods: `path.join()`, `path.resolve()`, `path.basename()`, `path.dirname()`, `path.extname()`.
 * - Callbacks receive `(err, data)` for async operations.
 * - Promisified APIs available via `fs.promises`.
 *
 * Run: node 15-file-system-basics.js
 */

// TASK
// 1. Use `fs.readFileSync` to read this file (`15-file-system-basics.js`) and log its contents.
// 2. Use `path.basename()` and `path.dirname()` to extract info from `__filename`.
// 3. Use `path.join()` to construct a path to a new file named `output.txt` in the same directory.
// 4. Write "Hello from Node.js File System!" to `output.txt` using `fs.writeFileSync`.
// 5. Append a new line with a timestamp to `output.txt` using `fs.appendFileSync`.
// 6. Check if `output.txt` exists using `fs.existsSync` and log the result.
// 7. Read `output.txt` using async `fs.readFile` with a callback and log its contents.
// 8. Delete `output.txt` using `fs.unlinkSync` (cleanup).
//
// Hints:
// - `fs.readFileSync(filePath, 'utf8')` returns a string.
// - `fs.writeFileSync(filePath, content)` overwrites the file.
// - `fs.appendFileSync(filePath, content)` appends to the file.
// - Use `new Date().toISOString()` for timestamps.
//
// Expected output:
// ```
// File contents: (first 100 chars of this file)...
// Basename: 15-file-system-basics.js
// Dirname: D:\Code\Nodejs_Practice\nodejs-learning\01-basic
// Wrote to output.txt
// Appended timestamp
// output.txt exists: true
// output.txt contents: Hello from Node.js File System!
// 2024-01-01T00:00:00.000Z
// Deleted output.txt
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
 * 1. What is the difference between `readFile` and `readFileSync`?
 * 2. Why use `path.join()` instead of string concatenation?
 * 3. What does the callback signature `(err, data)` mean in Node.js?
 *
 * MCQs
 * 1. `fs.readFileSync` is:
 *    A) async  B) sync  C) stream  D) promise
 * 2. `path.join()` is used for:
 *    A) reading files  B) constructing paths  C) deleting files  D) parsing URLs
 * 3. `fs.appendFileSync`:
 *    A) overwrites file  B) appends to file  C) reads file  D) deletes file
 */
