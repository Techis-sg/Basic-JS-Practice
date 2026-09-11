/**
 * THEORY
 * - Debugging: finding and fixing errors in code.
 * - `node --inspect` enables the inspector (Chrome DevTools).
 * - `debugger` statement pauses execution.
 * - Heap snapshots: capture memory state to find leaks.
 * - `--max-old-space-size=4096` sets heap limit to 4096MB.
 * - Common memory leaks: global variables, closures, event listeners not removed.
 * - `process._getActiveHandles()` and `process._getActiveRequests()` show active async operations.
 * - Use `--inspect-brk` to break on first line.
 *
 * Run: node 09-memory-debugging.js
 * Debug: node --inspect 09-memory-debugging.js
 */

// TASK
// 1. Log active handles and requests using `process._getActiveHandles()` and `process._getActiveRequests()`.
// 2. Create a simple HTTP server and observe active handles.
// 3. Create a memory leak by adding elements to a global array.
// 4. Log memory usage before and after the leak.
// 5. Fix the leak by removing the global array reference.
// 6. Demonstrate using `debugger` statement (comment: "Put debugger here to pause").
// 7. Log how to run with inspector: `node --inspect filename.js`.
// 8. Create a function that simulates a heavy computation and log how to profile it.
//
// Hints:
// - Global array: `global.cache = [];` then `global.cache.push(...)`.
// - Active handles show what's keeping the event loop alive.
// - `debugger` keyword triggers breakpoint when inspector is attached.
//
// Expected output:
// ```
// Active handles: [Timeout, Socket, Server]
// Memory before leak: 5MB
// Memory after leak: 50MB
// Active handles after server close: []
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
 * 1. What is the Node.js inspector and how do you use it?
 * 2. What causes memory leaks in Node.js?
 * 3. How do you identify what's keeping the event loop alive?
 *
 * MCQs
 * 1. `--inspect` enables:
 *    A) logging  B) Chrome DevTools debugging  C) profiling only  D) nothing
 * 2. Common memory leak cause:
 *    A) using let  B) global variables growing  C) const  D) functions
 * 3. `process._getActiveHandles()` shows:
 *    A) memory  B) active async operations  C) CPU  D) network
 */
