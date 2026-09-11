/**
 * THEORY
 * - ESM = ECMAScript Modules. The standard JS module system.
 * - Use `import` to load modules and `export` / `export default` to expose them.
 * - Enable ESM by setting `"type": "module"` in package.json, or use .mjs extension.
 * - Import paths in ESM must include file extension for local files.
 *
 * Run: node 10-esm-modules.js
 */

// TASK
// 1. Create a local module file named `math-utils.mjs` in the same folder with:
//    - A named export `multiply(a, b)` returning `a * b`.
//    - A default export `PI = 3.14159`.
// 2. In THIS file, import both exports from `math-utils.mjs`.
// 3. Call `multiply(3, 4)` and log the result.
// 4. Log the default export `PI`.
// 5. Re-export `multiply` from this file so other modules can use it.
//
// Hints:
// - Use `import { multiply } from './math-utils.mjs'`.
// - Use `import PI from './math-utils.mjs'` for default export.
// - Use `export { multiply }` to re-export.
//
// Expected output:
// ```
// multiply(3, 4) = 12
// PI = 3.14159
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
 * 1. How do you enable ESM in Node.js?
 * 2. What is the difference between named and default exports?
 * 3. Why must ESM local imports include the file extension?
 *
 * MCQs
 * 1. ESM default export syntax:
 *    A) export default  B) module.exports  C) exports.default  D) export = default
 * 2. To use ESM in a .js file, package.json needs:
 *    A) "module": "commonjs"  B) "type": "module"  C) "esm": true  D) None
 * 3. Named export syntax:
 *    A) export name  B) export { name }  C) exports.name  D) export default name
 */
