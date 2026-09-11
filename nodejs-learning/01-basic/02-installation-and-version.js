/**
 * THEORY
 * - Install Node.js from https://nodejs.org or use a version manager (nvm, nvm-windows, fnm).
 * - Check versions with `node --version` and `npm --version`.
 * - LTS = Long Term Support. Use LTS for production.
 * - Use `node -e "code"` to run inline code.
 *
 * Run: node 02-installation-and-version.js
 */

// TASK
// 1. Log the Node.js version using `process.version`.
// 2. Log the npm version using `process.env.npm_config_user_agent` if available, otherwise use `npm --version` in terminal.
// 3. Log the architecture using `process.arch`.
// 4. Log whether the current version is LTS using `process.version` (hint: it contains 'lts' for LTS builds).
// 5. Use `node -e` in terminal to run `console.log('hello')` without a file.
//
// Hints:
// - `process.version` returns a string like 'v20.10.0'.
// - `process.arch` returns 'x64', 'arm64', etc.
//
// Expected output:
// ```
// Node version: v20.x.x
// Architecture: x64
// Is LTS: true/false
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
 * 1. How do you check the installed Node.js version?
 * 2. What does LTS stand for and why does it matter?
 * 3. What is a version manager and why use one?
 *
 * MCQs
 * 1. Which command checks Node version?
 *    A) node -v  B) node --version  C) node version  D) Both A and B
 * 2. LTS means:
 *    A) Long Term Support  B) Latest Test Server  C) Low Time Sync  D) None
 * 3. Which is a Node version manager?
 *    A) nvm  B) npx  C) npm  D) nodemon
 */
