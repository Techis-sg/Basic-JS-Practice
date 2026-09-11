/**
 * THEORY
 * - `setTimeout(callback, ms)`: runs callback after at least `ms` milliseconds.
 * - `setInterval(callback, ms)`: runs callback every `ms` milliseconds.
 * - `setImmediate(callback)`: runs callback after I/O events in check phase.
 * - `process.nextTick(callback)`: runs callback before event loop continues (microtask).
 * - Timers are not guaranteed to be exact due to event loop scheduling.
 * - Always clear timers with `clearTimeout` / `clearInterval` to prevent memory leaks.
 *
 * Run: node 07-timers.js
 */

// TASK
// 1. Use `setTimeout` to log "Hello" after 1000ms.
// 2. Use `setInterval` to log "Tick" every 500ms, 3 times, then clear it.
// 3. Use `setImmediate` to log "Immediate" and observe when it runs.
// 4. Use `process.nextTick` to log "Next tick" and observe when it runs.
// 5. Create a timer that can be cancelled: store the timeout ID and clear it after 200ms.
// 6. Compare the order of execution when all are scheduled in the same scope.
//
// Hints:
// - `const id = setTimeout(() => {}, 1000); clearTimeout(id);`
// - `const id = setInterval(() => {}, 500); clearInterval(id);`
// - Count ticks in interval and clear after 3.
//
// Expected output:
// ```
// Start
// Next tick
// Immediate
// Hello
// Tick (x3)
// Cancelled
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
 * 1. What is the difference between setTimeout and setImmediate?
 * 2. When would you use setInterval?
 * 3. Why is it important to clear timers?
 *
 * MCQs
 * 1. `setTimeout` runs after:
 *    A) exactly ms ms  B) at least ms ms  C) never  D) immediately
 * 2. `setInterval` runs:
 *    A) once  B) repeatedly  C) never  D) on error
 * 3. `process.nextTick()` runs:
 *    A) after timers  B) before event loop continues  C) never  D) on I/O
 */
