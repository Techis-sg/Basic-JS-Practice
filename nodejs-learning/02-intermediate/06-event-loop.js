/**
 * THEORY
 * - Event loop: the mechanism that handles async operations in Node.js.
 * - Phases (in order): timers, pending callbacks, idle/prepare, poll, check, close callbacks.
 * - Microtasks: process.nextTick() and Promise callbacks. Run after each phase, before event loop continues.
 * - Macrotasks: setTimeout, setInterval, setImmediate, I/O callbacks. Run in their respective phases.
 * - Call stack: executes synchronous code first.
 * - `process.nextTick()` runs before any other event loop phase.
 * - `setImmediate()` runs after I/O events in the check phase.
 *
 * Run: node 06-event-loop.js
 */

// TASK
// 1. Log "Start" and "End" synchronously.
// 2. Schedule `setTimeout(() => console.log('Timeout'), 0)`.
// 3. Schedule `setImmediate(() => console.log('Immediate'))`.
// 4. Schedule `process.nextTick(() => console.log('Next tick'))`.
// 5. Run this script and observe the order. Explain why it happens.
// 6. Move the setTimeout/setImmediate into an I/O callback (e.g., after `fs.readFile`) and observe order change.
// 7. Log which runs first: nextTick or Promise.resolve().then().
//
// Hints:
// - Order in main script: sync code, nextTick, promises, timers/poll, immediate.
// - Order inside I/O callback: nextTick, promises, immediate, timers.
//
// Expected output (main script):
// ```
// Start
// End
// Next tick
// Promise then
// Timeout
// Immediate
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
 * 1. What is the Node.js event loop?
 * 2. What is the difference between nextTick and setImmediate?
 * 3. What are microtasks and macrotasks?
 *
 * MCQs
 * 1. Event loop handles:
 *    A) only sync code  B) async operations  C) memory  D) threads
 * 2. `process.nextTick()` runs:
 *    A) after I/O  B) before event loop continues  C) never  D) immediately
 * 3. `setImmediate()` runs in:
 *    A) timers phase  B) check phase  C) poll phase  D) next tick
 */
