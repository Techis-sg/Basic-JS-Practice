/**
 * THEORY
 * - Modules let you split code into reusable pieces.
 * - CommonJS (CJS): `require()` and `module.exports` / `exports`. Default in Node for .js files.
 * - ESM: `import` and `export`. Requires `"type": "module"` in package.json or .mjs extension.
 * - Built-in modules like `fs`, `path`, `http` are imported by name: `const fs = require('fs')`.
 *
 * Run: node 08-modules-overview.js
 */

// TASK
// 1. Log the difference between CommonJS and ESM in your own words.
// 2. List 3 built-in Node modules you know.
// 3. Explain when you'd use ESM over CommonJS.
// 4. Explain the purpose of `package.json`'s `"type"` field for modules.
//
// Hints:
// - This is a conceptual exercise. Write clear comments and logs.
// - CommonJS uses `require()`, ESM uses `import`.
//
// Expected output:
// ```
// Difference: CommonJS uses require/module.exports; ESM uses import/export.
// Built-in modules: fs, path, http
// When to use ESM: for modern syntax, tree-shaking, native browser compatibility.
// type field: sets module system for .js files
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
 * 1. What is a module in Node.js?
 * 2. What is the difference between CommonJS and ESM?
 * 3. How do you make Node treat .js files as ESM?
 *
 * MCQs
 * 1. CommonJS uses:
 *    A) import/export  B) require/module.exports  C) #include  D) None
 * 2. ESM requires:
 *    A) .cjs extension  B) "type": "module" in package.json  C) require()  D) None
 * 3. `module.exports` is part of:
 *    A) ESM  B) CommonJS  C) TypeScript  D) Browser
 */
