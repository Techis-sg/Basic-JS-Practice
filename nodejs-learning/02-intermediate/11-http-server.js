/**
 * THEORY
 * - An HTTP server listens for requests and sends responses.
 * - `server.listen(port, hostname, callback)` starts the server.
 * - `server.close()` stops the server gracefully.
 * - Request methods: GET, POST, PUT, DELETE, etc.
 * - Request URL path and query string are available via `req.url`.
 * - Headers are available via `req.headers`.
 * - Response headers are set via `res.setHeader(name, value)`.
 *
 * Run: node 11-http-server.js
 * Test: curl http://localhost:3000/hello
 */

// TASK
// 1. Create an HTTP server on port 3000.
// 2. Respond with different content based on the request path:
//    - `/` -> "Welcome to the Home Page"
//    - `/about` -> "About Us"
//    - `/contact` -> "Contact: contact@example.com"
// 3. Respond with 404 and "Not Found" for unknown paths.
// 4. Log each request with method, URL, and timestamp.
// 5. Add a graceful shutdown: listen for SIGINT (Ctrl+C) and close the server.
// 6. Add a health check endpoint `/health` that returns JSON `{ status: "ok" }`.
//
// Hints:
// - Parse `req.url` to get the pathname (ignore query string for now).
// - Use `res.setHeader('Content-Type', 'application/json')` for JSON.
// - `JSON.stringify(obj)` converts JS object to JSON string.
// - `process.on('SIGINT', () => { server.close(() => process.exit(0)); });`
//
// Expected output (terminal):
// ```
// Server running on http://localhost:3000
// GET / 200
// GET /about 200
// GET /unknown 404
// ```
//
// Expected output (curl http://localhost:3000/health):
// ```
// {"status":"ok"}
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
 * 1. How do you create a basic HTTP server in Node.js?
 * 2. What is the purpose of `res.end()`?
 * 3. How do you handle graceful shutdown?
 *
 * MCQs
 * 1. `server.listen(3000)` starts the server on:
 *    A) all interfaces  B) localhost only  C) HTTPS  D) FTP
 * 2. To send JSON response:
 *    A) res.send()  B) res.end(JSON.stringify(obj))  C) res.json()  D) res.writeJSON()
 * 3. Graceful shutdown listens for:
 *    A) SIGINT  B) SIGKILL  C) SIGTERM  D) Both A and C
 */
