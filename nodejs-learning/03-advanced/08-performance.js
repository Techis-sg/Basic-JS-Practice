/**
 * THEORY
 * - Performance concepts in Node.js:
 *   - Event loop lag: delay between scheduled and executed timers.
 *   - CPU profiling: finding hotspots in CPU usage.
 *   - Memory usage: heap, RSS, external memory.
 *   - `process.memoryUsage()` returns heapUsed, heapTotal, rss, external.
 *   - `process.cpuUsage()` returns user and system CPU time.
 *   - `--max-old-space-size` flag to set V8 heap limit.
 *   - Use `performance.now()` for high-resolution timing.
 *   - Avoid synchronous operations in hot paths.
 *   - Use streams for large data, caching for repeated requests.
 *
 * Run: node 08-performance.js
 */

// TASK
// 1. Log current memory usage using `process.memoryUsage()`.
// 2. Log current CPU usage using `process.cpuUsage()`.
// 3. Create a function that measures execution time of a sync operation.
// 4. Create a function that measures execution time of an async operation.
// 5. Simulate memory usage by creating a large array and logging memory before/after.
// 6. Demonstrate garbage collection effect by nullifying references and logging memory.
// 7. Measure event loop lag using `setTimeout` vs `setImmediate`.
// 8. Log the number of CPU cores and current process memory limit.
//
// Hints:
// - `process.memoryUsage()` returns `{ rss, heapTotal, heapUsed, external }`
// - `performance.now()` gives millisecond precision
// - Large array: `const arr = new Array(1000000).fill('x');`
// - Set to null: `arr = null;` then force GC observation (GC is non-deterministic).
//
// Expected output:
// ```
// Memory: { rss: 12345678, heapUsed: 5678901, ... }
// CPU: { user: 123456, system: 78901 }
// Sync time: 5ms
// Async time: 1ms
// Before large array: heapUsed: 5MB
// After large array: heapUsed: 15MB
// After null: heapUsed: 6MB
// Event loop lag: 0.5ms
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
 * 1. What is event loop lag?
 * 2. How do you measure memory usage in Node.js?
 * 3. What is the V8 heap and why does it matter?
 *
 * MCQs
 * 1. `process.memoryUsage()` returns:
 *    A) only RSS  B) heap, RSS, external  C) CPU usage  D) network stats
 * 2. Event loop lag indicates:
 *    A) memory leak  B) event loop blocking  C) network speed  D) disk speed
 * 3. `performance.now()` gives:
 *    A) seconds  B) milliseconds with sub-ms precision  C) nanoseconds  D) Date
 */
