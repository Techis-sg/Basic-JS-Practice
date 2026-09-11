/**
 * THEORY
 * - Node.js has a built-in test runner: `node:test` module.
 * - Import with `import { test, describe, it } from 'node:test';` (ESM) or `require('node:test')` (CJS).
 * - `test(name, callback)` or `it(name, callback)` defines a test.
 * - `describe(name, callback)` groups related tests.
 * - Assertions: `assert.strictEqual(actual, expected)`, `assert.deepEqual`, `assert.throws`, etc.
 * - Run tests with `node --test` or `node filename.js`.
 * - Coverage: `node --test --experimental-test-coverage`.
 *
 * Run: node 18-testing.js
 */

// TASK
// 1. Import `test`, `describe`, and `assert` from `node:test`.
// 2. Create a `describe` block named "Math Utils".
// 3. Write tests for a simple `add(a, b)` function:
//    - Should return sum of two positive numbers
//    - Should return sum with negative numbers
//    - Should return 0 when both are 0
// 4. Write tests for a `divide(a, b)` function:
//    - Should return correct division
//    - Should throw when dividing by zero
// 5. Use `assert.strictEqual` for numeric comparisons.
// 6. Use `assert.throws` for error cases.
// 7. Run the tests with `node --test 18-testing.js` and verify they pass.
//
// Hints:
// - `import { test, describe } from 'node:test'; import assert from 'node:assert';`
// - `function add(a, b) { return a + b; }`
// - `function divide(a, b) { if (b === 0) throw new Error('Division by zero'); return a / b; }`
// - `assert.strictEqual(add(2, 3), 5);`
// - `assert.throws(() => divide(1, 0), { message: 'Division by zero' });`
//
// Expected output:
// ```
// ▶ Math Utils
//   ✔ add positive numbers (0.123ms)
//   ✔ add negative numbers (0.045ms)
//   ✔ divide by zero throws (0.001ms)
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
 * 1. What is the built-in Node.js test runner?
 * 2. How do you group tests in Node.js test runner?
 * 3. How do you run tests with coverage?
 *
 * MCQs
 * 1. Node.js test runner is imported from:
 *    A) 'jest'  B) 'node:test'  C) 'mocha'  D) 'ava'
 * 2. To group tests:
 *    A) group()  B) describe()  C) suite()  D) context()
 * 3. Run tests with coverage:
 *    A) node --coverage  B) node --test --experimental-test-coverage  C) npm test  D) node test
 */
