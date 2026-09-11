/**
 * THEORY
 * - Environment variables store configuration outside code.
 * - `process.env` is an object containing all environment variables.
 * - Access with `process.env.VAR_NAME` or `process.env['VAR_NAME']`.
 * - Use `.env` files for local development with packages like `dotenv`.
 * - Never commit secrets to version control.
 * - `process.env` values are always strings.
 *
 * Run: node 15-env-variables.js
 */

// TASK
// 1. Log the value of `process.env.PATH`.
// 2. Log the value of `process.env.NODE_ENV` or 'development' if not set.
// 3. Create a `.env` file in the same directory with:
//    ```
//    PORT=3000
//    API_KEY=secret123
//    NODE_ENV=development
//    ```
// 4. Load the `.env` file without external packages by reading and parsing it manually.
// 5. Use the loaded env vars to configure a simple server (just log the config).
// 6. Demonstrate that `process.env` values are strings (log typeof).
// 7. Show how to set env vars inline in terminal:
//    - Windows: `$env:PORT="4000"; node 15-env-variables.js`
//    - Unix: `PORT=4000 node 15-env-variables.js`
//
// Hints:
// - Parse .env: split each line on `=`, trim whitespace.
// - Ignore comments (lines starting with `#`) and empty lines.
// - `typeof process.env.PORT` is always 'string'.
//
// Expected output:
// ```
// PATH: C:\Windows\...
// NODE_ENV: development
// PORT: 3000
// API_KEY: secret123
// typeof PORT: string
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
 * 1. What are environment variables?
 * 2. How do you access environment variables in Node.js?
 * 3. Why should you not commit .env files to version control?
 *
 * MCQs
 * 1. `process.env` is:
 *    A) array  B) object  C) string  D) function
 * 2. Environment variable values are:
 *    A) always strings  B) typed  C) numbers only  D) booleans only
 * 3. `.env` files are used for:
 *    A) dependencies  B) configuration/secrets  C) source code  D) tests
 */
