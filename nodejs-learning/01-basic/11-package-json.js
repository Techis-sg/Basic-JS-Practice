/**
 * THEORY
 * - `package.json` is the manifest for Node.js projects.
 * - It defines metadata, dependencies, scripts, and configuration.
 * - Key fields: `name`, `version`, `main`, `type`, `scripts`, `dependencies`, `devDependencies`.
 * - Initialize with `npm init` or `npm init -y` for defaults.
 *
 * Run: node 11-package-json.js
 */

// TASK
// 1. Log the contents of the nearest `package.json` file (if it exists).
// 2. If no `package.json` exists, log instructions to create one.
// 3. Parse the `package.json` and log:
//    - Project name
//    - Version
//    - Whether it's an ESM or CommonJS project
//    - List of scripts
// 4. If `dependencies` exist, log the count of dependencies.
//
// Hints:
// - Use `fs.readFileSync` or `fs.readFile` to read package.json.
// - Use `JSON.parse()` to parse it.
// - Handle the case where the file doesn't exist.
//
// Expected output:
// ```
// Name: nodejs-learning
// Version: 1.0.0
// Module type: module
// Scripts: { test: "node --test" }
// Dependencies: 0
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
 * 1. What is `package.json`?
 * 2. What is the difference between `dependencies` and `devDependencies`?
 * 3. How do you specify that a project uses ESM?
 *
 * MCQs
 * 1. `npm init` creates:
 *    A) node_modules  B) package.json  C) package-lock.json  D) index.js
 * 2. `devDependencies` are for:
 *    A) production only  B) development only  C) both  D) neither
 * 3. `"type": "module"` enables:
 *    A) CommonJS  B) ESM  C) TypeScript  D) JSX
 */
