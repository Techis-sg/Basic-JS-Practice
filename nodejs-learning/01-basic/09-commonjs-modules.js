/**
 * THEORY
 * - CommonJS is Node's original module system.
 * - `require(moduleName)` imports a module.
 * - `module.exports` or `exports` exports values from a module.
 * - Built-in modules: `fs`, `path`, `http`, `events`, `util`, etc.
 * - `require()` caches modules after first load.
 *
 * Run: node 09-commonjs-modules.js
 */

// TASK
// 1. Create a local module file named `utils.js` in the same folder with:
//    - An exported function `add(a, b)` that returns `a + b`.
//    - An exported function `greet(name)` that returns `Hello, ${name}!`.
// 2. In THIS file, import `utils.js` using `require()`.
// 3. Call both functions and log the results.
// 4. Log the exported object from `utils.js` to inspect its shape.
// 5. Demonstrate module caching by requiring the same module twice and comparing with `===`.
//
// Hints:
// - Create `utils.js` first with `module.exports = { add, greet }`.
// - Use `const utils = require('./utils')`.
//
// Expected output:
// ```
// Sum: 5
// Greeting: Hello, Alice!
// Exports: { add: [Function: add], greet: [Function: greet] }
// Cached: true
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
 * 1. How do you export a function in CommonJS?
 * 2. How do you import a local module in CommonJS?
 * 3. What is module caching in Node.js?
 *
 * MCQs
 * 1. `module.exports` is used for:
 *    A) importing  B) exporting  C) debugging  D) testing
 * 2. `require()` caches modules:
 *    A) never  B) always  C) only in production  D) only in ESM
 * 3. To import a local file named `helper.js`:
 *    A) require('helper')  B) require('./helper')  C) import helper  D) require(helper)
 */
