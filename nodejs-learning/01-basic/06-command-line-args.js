/**
 * THEORY
 * - `process.argv` is an array of command-line arguments passed to the process.
 * - `process.argv[0]` is the Node executable path.
 * - `process.argv[1]` is the script path.
 * - Additional args start at index 2.
 * - Useful for CLI tools that accept flags/values.
 *
 * Run: node 06-command-line-args.js hello world 42
 */

// TASK
// 1. Log all arguments from `process.argv`.
// 2. Log only the user-provided arguments (skip index 0 and 1).
// 3. Calculate the sum of all numeric arguments.
// 4. If no numeric arguments are provided, log "No numbers provided".
//
// Hints:
// - Use `Array.prototype.slice(2)` to get user args.
// - Use `Number()` or `parseInt()` to convert strings to numbers.
// - Use `isNaN()` to check if a value is numeric.
//
// Expected output when run with: `node 06-command-line-args.js hello world 42`
// ```
// All args: [ 'node', '...06-command-line-args.js', 'hello', 'world', '42' ]
// User args: [ 'hello', 'world', '42' ]
// Sum: 42
// ```
//
// Expected output when run with: `node 06-command-line-args.js`
// ```
// All args: [ 'node', '...06-command-line-args.js' ]
// User args: []
// No numbers provided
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
 * 1. What is `process.argv`?
 * 2. Which index contains the script filename in `process.argv`?
 * 3. How do you get only user-provided arguments from `process.argv`?
 *
 * MCQs
 * 1. `process.argv[0]` is:
 *    A) script path  B) node executable  C) first arg  D) undefined
 * 2. User arguments start at index:
 *    A) 0  B) 1  C) 2  D) 3
 * 3. To convert string to number in JS:
 *    A) str.toNumber()  B) Number(str)  C) parseInt(str)  D) Both B and C
 */
