/**
 * THEORY
 * - `cluster` module allows creating multiple processes that share a server port.
 * - Useful for utilizing multi-core CPUs for HTTP servers.
 * - `cluster.fork()` creates a new worker process.
 * - `cluster.isPrimary` / `cluster.isWorker` identify the main vs worker process.
 * - Workers communicate with primary via `process.send()` and `process.on('message')`.
 * - Load balancing: OS distributes connections across workers (on most platforms).
 * - Alternative: use process manager like PM2 for production clustering.
 *
 * Run: node 07-cluster.js
 */

// TASK
// 1. Check if `cluster` module is available and log it.
// 2. If primary, fork 4 worker processes.
// 3. Each worker should:
//    - Create an HTTP server on port 3000
//    - Respond with "Hello from Worker PID: <pid>"
// 4. In primary, listen for 'online' and 'exit' events on workers.
// 5. Restart a worker if it exits (fork a new one).
// 6. Log when each worker comes online and when it exits.
// 7. If worker, run the server (use `cluster.isWorker` check).
// 8. Test with curl and observe different PIDs being returned (load balanced).
//
// Hints:
// - `const cluster = require('node:cluster'); const os = require('node:os');`
// - `if (cluster.isPrimary) { for (let i = 0; i < numCPUs; i++) cluster.fork(); }`
// - `if (cluster.isWorker) { createServer(); }`
// - `process.on('message', msg => { ... })` for worker communication.
//
// Expected output:
// ```
// Primary 12345 running
// Worker 12346 online
// Worker 12347 online
// Worker 12346 exited with code 0
// Forking new worker...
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
 * 1. What is the cluster module used for?
 * 2. How does load balancing work in Node.js cluster?
 * 3. What is the difference between cluster and worker threads?
 *
 * MCQs
 * 1. `cluster.fork()` creates:
 *    A) thread  B) worker process  C) stream  D) promise
 * 2. `cluster.isPrimary` is true in:
 *    A) worker  B) main process  C) both  D) never
 * 3. Cluster is useful for:
 *    A) I/O only  B) utilizing multi-core CPUs  C) single core  D) debugging
 */
