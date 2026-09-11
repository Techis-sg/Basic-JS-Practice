/**
 * THEORY
 * - Request object (`req`) contains: method, url, headers, and body (for POST/PUT).
 * - Response object (`res`) contains: methods to set status, headers, and send body.
 * - Query parameters: parse from `req.url` after `?`.
 * - Request body: collect chunks from `req.on('data')` and `req.on('end')`.
 * - Common headers: Content-Type, Authorization, Accept.
 * - CORS: Cross-Origin Resource Sharing. Use `res.setHeader('Access-Control-Allow-Origin', '*')` for simple cases.
 *
 * Run: node 13-request-response.js
 */

// TASK
// 1. Create an HTTP server on port 3001.
// 2. Log all incoming request headers.
// 3. Parse and log query parameters from the URL.
// 4. Create a POST endpoint `/api/data` that:
//    - Accepts JSON body
//    - Validates Content-Type is application/json
//    - Parses the body and echoes it back with added `receivedAt` timestamp
// 5. Create a GET endpoint `/api/echo` that echoes back query params as JSON.
// 6. Add CORS headers to all responses.
// 7. Handle malformed JSON bodies with a 400 response.
// 8. Return appropriate status codes for all responses.
//
// Hints:
// - Parse query string: `const url = new URL(req.url, 'http://localhost'); const params = Object.fromEntries(url.searchParams);`
// - Collect body: `let body = ''; req.on('data', chunk => body += chunk); req.on('end', () => { ... });`
// - `JSON.parse(body)` can throw - use try/catch.
//
// Expected output:
// ```
// GET /api/echo?name=Alice&age=30
// Headers: { ... }
// Query: { name: 'Alice', age: '30' }
// Response: { name: 'Alice', age: '30' }
//
// POST /api/data with { "name": "Bob" }
// Response: { name: 'Bob', receivedAt: '2024-01-01T00:00:00.000Z' }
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
 * 1. How do you read query parameters from a request URL?
 * 2. How do you parse a JSON request body in Node.js?
 * 3. What is CORS and why is it needed?
 *
 * MCQs
 * 1. Query parameters are found:
 *    A) in headers  B) after ? in URL  C) in body  D) in method
 * 2. To parse JSON body:
 *    A) req.body  B) JSON.parse(collected chunks)  C) req.json()  D) res.parse()
 * 3. CORS headers control:
 *    A) caching  B) cross-origin requests  C) cookies  D) compression
 */
