/**
 * THEORY
 * - Logging is essential for debugging and monitoring applications.
 * - `console.log()` - general output (stdout).
 * - `console.error()` - error output (stderr).
 * - `console.warn()` - warning output.
 * - `console.info()` - informational output.
 * - Structured logging: include timestamp, level, message, metadata.
 * - For production, consider libraries like `pino` or `winston`.
 *
 * Run: node 16-logging.js
 */

// TASK
// 1. Create a simple `Logger` class/object with methods: `info`, `warn`, `error`, `debug`.
// 2. Each method should log with:
//    - ISO timestamp
//    - Log level (INFO, WARN, ERROR, DEBUG)
//    - The message
//    - Optional metadata object
// 3. Example output: `[2024-01-01T00:00:00.000Z] [INFO] Application started`
// 4. Add a method `logRequest(method, url, statusCode)` that logs HTTP requests.
// 5. Create a global `logger` instance and use it to log:
//    - Application startup
//    - A simulated request
//    - An error with stack trace
//    - A warning
// 6. Show the difference between console.log/error/warn outputs.
//
// Hints:
// - Use template literals for formatting.
// - `new Date().toISOString()` for timestamps.
// - `logger.error('Failed', { error: err.message, stack: err.stack })`
//
// Expected output:
// ```
// [2024-01-01T00:00:00.000Z] [INFO] Application started
// [2024-01-01T00:00:00.000Z] [INFO] GET /api/users 200
// [2024-01-01T00:00:00.000Z] [WARN] High memory usage
// [2024-01-01T00:00:00.000Z] [ERROR] Failed to connect { error: '...', stack: '...' }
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
 * 1. What is the difference between console.log and console.error?
 * 2. Why is structured logging important?
 * 3. What information should a good log entry contain?
 *
 * MCQs
 * 1. `console.error()` writes to:
 *    A) stdout  B) stderr  C) file  D) database
 * 2. Good log entries include:
 *    A) only message  B) timestamp, level, message, context  C) only errors  D) stack only
 * 3. Structured logging means:
 *    A) plain text  B) formatted with metadata  C) no timestamps  D) only warnings
 */
