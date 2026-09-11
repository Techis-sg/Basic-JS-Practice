/**
 * THEORY
 * - Validation ensures data meets expected format/type/range before processing.
 * - Can use libraries like `zod`, `joi`, or manual validation.
 * - Error handling patterns: custom error classes, error middleware, centralized error handler.
 * - Async error handling: use try/catch with async/await, or .catch() with Promises.
 * - HTTP error responses: 400 (bad request), 401 (unauthorized), 403 (forbidden), 404 (not found), 500 (server error).
 *
 * Run: node 17-validation.js
 */

// TASK
// 1. Create a custom `ValidationError` class extending `Error`.
// 2. Create a custom `AppError` class with `statusCode` and `isOperational` flag.
// 3. Create a `validateUser(user)` function that checks:
//    - `name` is a non-empty string
//    - `age` is a number between 0 and 150
//    - `email` contains '@'
//    Throws `ValidationError` with descriptive messages on failure.
// 4. Create an async function `createUser(req, res)` that:
//    - Validates `req.body` using `validateUser`
//    - On success: returns 201 with created user
//    - On validation error: returns 400 with error details
//    - On unexpected error: returns 500
// 5. Create a centralized `errorHandler(err, req, res, next)` middleware.
// 6. Test with valid and invalid user data.
//
// Hints:
// - `class ValidationError extends Error { constructor(message) { super(message); this.name = 'ValidationError'; } }`
// - `class AppError extends Error { constructor(message, statusCode) { super(message); this.statusCode = statusCode; } }`
// - Check types with `typeof`, ranges with comparisons.
//
// Expected output:
// ```
// Valid user: 201 { id: 1, name: 'Alice', age: 30 }
// Invalid user: 400 { error: 'Name is required' }
// Unexpected error: 500 { error: 'Internal server error' }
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
 * 1. Why is input validation important?
 * 2. What is the purpose of custom error classes?
 * 3. How do you handle async errors in Express-like patterns?
 *
 * MCQs
 * 1. ValidationError should be used for:
 *    A) server crashes  B) invalid input  C) network issues  D) database errors
 * 2. HTTP 400 means:
 *    A) Not Found  B) Bad Request  C) Unauthorized  D) Server Error
 * 3. Centralized error handler:
 *    A) repeats code  B) consolidates error logic  C) ignores errors  D) logs only
 */
