/**
 * THEORY
 * - Worker threads enable true parallelism within a single Node.js process.
 * - Use for CPU-intensive tasks that would block the event loop.
 * - `new Worker(filename, { workerData })` creates a worker.
 * - Worker uses `worker_threads` module: `parentPort`, `workerData`, `MessageChannel`.
 * - Communication: `parentPort.postMessage(data)` and `parentPort.on('message', handler)`.
 * - Workers share memory via `SharedArrayBuffer` but not regular variables.
 * - Transfer `ArrayBuffer` with zero-copy using `transferList`.
 *
 * Run: node 06-worker-threads.js
 */

// TASK
// 1. Create a worker file `cpu-worker.js` that:
//    - Receives `n` via `workerData`
//    - Calculates fibonacci(n)
//    - Posts the result back to parent
// 2. In this file, create a Worker with `workerData: { n: 40 }`.
// 3. Listen for 'message' from the worker and log the result.
// 4. Measure time for worker to complete.
// 5. Create a second worker using `MessageChannel` for two-way communication.
// 6. Send a message to worker2 and wait for response.
// 7. Handle worker errors with 'error' event.
// 8. Demonstrate that main thread is NOT blocked while worker runs (use setTimeout).
//
// Hints:
// - Worker file: `const { parentPort, workerData } = require('worker_threads'); parentPort.postMessage(result);`
// - Main: `const worker = new Worker('./cpu-worker.js', { workerData: { n: 40 } });`
// - `worker.on('message', msg => console.log(msg));`
// - `worker.on('error', err => console.error(err));`
//
// Expected output:
// ```
// Worker result: 102334155
// Worker time: 500ms
// Main thread: not blocked
// Worker2 response: received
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
 * 1. What are worker threads in Node.js?
 * 2. How do you communicate between main thread and worker?
 * 3. When should you use worker threads?
 *
 * MCQs
 * 1. Worker threads enable:
 *    A) I/O parallelism  B) CPU parallelism  C) HTTP only  D) file access
 * 2. `workerData` is:
 *    A) sent from worker  B) sent from parent  C) shared memory  D) global
 * 3. `parentPort` is available in:
 *    A) main thread  B) worker thread  C) both  D) neither
 */
