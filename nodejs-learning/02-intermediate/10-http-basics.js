/**
 * THEORY
 * - `http` module is a built-in Node.js module for creating HTTP servers and making requests.
 * - `http.createServer((req, res) => { ... })` creates a server.
 * - Request object (`req`): contains method, url, headers.
 * - Response object (`res`): methods like `writeHead`, `write`, `end`, `setHeader`.
 * - Common status codes: 200 (OK), 404 (Not Found), 500 (Internal Server Error).
 * - `res.end()` must be called to finish the response.
 *
 * Run: node 10-http-basics.js
 * Test with: curl http://localhost:3000
 */

// TASK
// 1. Create an HTTP server using `http.createServer`.
// 2. Log the request method and URL for every incoming request.
// 3. Respond with "Hello from Node.js HTTP!" for all requests.
// 4. Set the response status code to 200 and Content-Type to text/plain.
// 5. Listen on port 3000 and log when the server starts.
// 6. Handle errors during server creation or listening.
// 7. Test with curl or browser: `curl http://localhost:3000`.
//
// Hints:
// - `const server = http.createServer((req, res) => { ... });`
// - `server.listen(3000, () => console.log('Server running'));`
// - `res.writeHead(200, { 'Content-Type': 'text/plain' });`
// - `res.end('Hello from Node.js HTTP!');`
//
// Expected output (terminal):
// ```
// Server running on http://localhost:3000
// GET / 200
// ```
//
// Expected output (curl):
// ```
// Hello from Node.js HTTP!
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
 * 1. What is the `http` module in Node.js?
 * 2. What are `req` and `res` in an HTTP server callback?
 * 3. Why must you call `res.end()`?
 *
 * MCQs
 * 1. `http.createServer` returns:
 *    A) request  B) server  C) response  D) stream
 * 2. `res.writeHead` sets:
 *    A) body  B) status and headers  C) URL  D) method
 * 3. To start listening:
 *    A) server.start()  B) server.listen()  C) server.run()  D) server.open()
 */
