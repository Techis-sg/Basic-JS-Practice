/**
 * THEORY
 * - Node.js concurrency models:
 *   1. Event loop (single-threaded): best for I/O-bound tasks.
 *   2. Child processes: separate OS processes, good for CPU-heavy work.
 *   3. Worker threads: true parallelism within one process, share memory.
 *   4. Cluster: multiple processes sharing a port, for scaling across CPU cores.
 * - Choose based on workload: I/O vs CPU, memory sharing needs, scaling requirements.
 * - Worker threads: `new Worker(filename, { workerData })`.
 * - Child processes: `child_process.spawn()`, `exec()`, `fork()`.
 * - Cluster: `cluster.fork()`, `cluster.isPrimary`.
 *
 * Run: node 04-concurrency.js
 */

// TASK
// 1. Log the number of available CPU cores using `os.cpus().length`.
// 2. Compare and contrast the 4 concurrency models in comments/logs.
// 3. Create a CPU-intensive function `fibonacci(n)` that calculates the nth Fibonacci number.
// 4. Measure time to calculate `fibonacci(40)` synchronously.
// 5. Measure time to calculate `fibonacci(40)` using a worker thread.
// 6. Compare the times and log the results.
// 7. Explain when to use each model based on the results.
//
// Hints:
// - `os.cpus()` returns array of CPU objects.
// - Worker thread: create `worker.js` that imports `worker_threads` and computes fibonacci.
// - Use `performance.now()` or `Date.now()` to measure time.
// - Synchronous fibonacci blocks the event loop; worker thread doesn't.
//
// Expected output:
// ```
// CPU cores: 8
// Sync time: 500ms
// Worker thread time: 520ms
// Worker thread doesn't block event loop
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
 * 1. What are the different concurrency models in Node.js?
 * 2. When would you use worker threads vs child processes?
 * 3. What is the cluster module used for?
 *
 * MCQs
 * 1. Worker threads are for:
 *    A) I/O only  B) CPU-heavy tasks  C) HTTP only  D) files only
 * 2. Cluster module creates:
 *    A) threads  B) processes  C) streams  D) promises
 * 3. Event loop is:
 *    A) multi-threaded  B) single-threaded  C) blocking  D) synchronous
 */
