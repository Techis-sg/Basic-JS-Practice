/**
 * THEORY
 * - `Promise.all([p1, p2, ...])`: Wait for all promises to fulfill. Fails fast if any rejects.
 * - `Promise.allSettled([p1, p2, ...])`: Wait for all to settle (fulfill or reject). Returns array of results.
 * - `Promise.race([p1, p2, ...])`: Resolves/rejects with the first settled promise.
 * - `Promise.any([p1, p2, ...])`: Resolves with the first fulfilled promise. Rejects only if all reject.
 * - Useful for parallel operations and timeouts.
 *
 * Run: node 04-promises-advanced.js
 */

// TASK
// 1. Create three delay promises: `delay1` (300ms), `delay2` (500ms), `delay3` (100ms).
// 2. Use `Promise.all()` with all three and log when all complete.
// 3. Use `Promise.allSettled()` with the three delays and log the array of results.
// 4. Use `Promise.race()` with the three delays and log which one wins.
// 5. Create a promise that rejects after 200ms and one that resolves after 400ms.
//    Use `Promise.any()` and handle the case where all reject.
// 6. Demonstrate a timeout pattern using `Promise.race()` with `delay(3000)` and a fetch-like promise.
//
// Hints:
// - `Promise.all([...])` returns an array of results in order.
// - `Promise.allSettled([...])` returns objects with `status` and `value`/`reason`.
// - `Promise.race([...])` returns the first settled result.
//
// Expected output:
// ```
// All done in ~500ms
// Settled results: [{ status: 'fulfilled', value: undefined }, ...]
// Race winner: delay3
// Any result: ...
// Timeout: timed out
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
 * 1. What is the difference between Promise.all and Promise.allSettled?
 * 2. What does Promise.race do?
 * 3. When would you use Promise.any?
 *
 * MCQs
 * 1. `Promise.all` fails:
 *    A) never  B) on first rejection  C) on last rejection  D) always succeeds
 * 2. `Promise.allSettled` returns:
 *    A) first result  B) array of all results  C) error  D) nothing
 * 3. `Promise.race` resolves with:
 *    A) all results  B) first settled promise  C) last settled promise  D) never
 */
