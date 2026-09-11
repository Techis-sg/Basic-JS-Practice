/**
 * THEORY
 * - Security best practices for Node.js:
 *   - Input validation: never trust user input.
 *   - Use `https` in production, not `http`.
 *   - Sanitize inputs to prevent injection attacks.
 *   - Use `helmet` concepts: set security headers (CSP, X-Frame-Options, etc.).
 *   - Never use `eval()` or `new Function()` with user input.
 *   - Keep dependencies updated (`npm audit`, `npm audit fix`).
 *   - Use environment variables for secrets, not hardcoded values.
 *   - Validate and sanitize file paths to prevent traversal attacks.
 *   - Rate limiting to prevent DoS.
 *   - Use `crypto` module for hashing passwords, not plain text.
 *
 * Run: node 10-security.js
 */

// TASK
// 1. Create a function `sanitizeInput(input)` that:
//    - Trims whitespace
//    - Removes HTML tags using a simple regex
//    - Escapes special characters
//    - Returns sanitized string
// 2. Create a function `validatePath(userPath)` that prevents path traversal:
//    - Reject paths containing `..`
//    - Reject absolute paths
//    - Allow only relative paths within a base directory
// 3. Demonstrate why `eval(userInput)` is dangerous with a comment/example.
// 4. Create a simple password hashing example using `crypto.scryptSync`.
// 5. Show how to set security headers manually (helmet-like).
// 6. Create a rate limiter that tracks requests per IP (in-memory).
// 7. Validate an API key from environment variables.
//
// Hints:
// - `input.replace(/<[^>]*>/g, '')` removes HTML tags.
// - `path.normalize(userPath).startsWith(baseDir)` checks path safety.
// - `crypto.scryptSync(password, 'salt', 64).toString('hex')` hashes password.
// - Rate limiter: `const requests = new Map();` store timestamp per IP.
//
// Expected output:
// ```
// Sanitized: <script>alert('xss')</script> -> scriptalert('xss')
// Valid path: ./files/data.txt
// Invalid path: ../etc/passwd
// Hash: a1b2c3d4...
// Headers set: X-Content-Type-Options, X-Frame-Options
// Rate limited: too many requests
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
 * 1. What is input validation and why is it important?
 * 2. Why should you never use eval() with user input?
 * 3. What is path traversal and how do you prevent it?
 *
 * MCQs
 * 1. `eval()` is dangerous because:
 *    A) slow  B) executes arbitrary code  C) uses memory  D) deprecated
 * 2. Path traversal uses:
 *    A) /  B) ../  C) \\  D) //
 * 3. `crypto` module is for:
 *    A) HTTP  B) cryptography  C) streams  D) files
 */
