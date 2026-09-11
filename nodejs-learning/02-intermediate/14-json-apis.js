/**
 * THEORY
 * - JSON APIs send/receive JSON data over HTTP.
 * - `JSON.stringify(obj)` converts JS object to JSON string.
 * - `JSON.parse(str)` converts JSON string to JS object.
 * - Set `Content-Type: application/json` header for JSON responses.
 * - For JSON request bodies, set `Content-Type: application/json` header.
 * - REST APIs use standard HTTP methods and status codes.
 *
 * Run: node 14-json-apis.js
 */

// TASK
// 1. Create an HTTP server on port 3002.
// 2. Create a GET `/api/status` endpoint returning `{ status: "ok", uptime: process.uptime() }`.
// 3. Create a POST `/api/echo` endpoint that:
//    - Accepts JSON body
//    - Validates it has a `message` field
//    - Returns `{ echo: "Your message", length: message.length, timestamp: Date.now() }`
// 4. Create a GET `/api/users` endpoint returning a JSON array of mock users.
// 5. Create a GET `/api/users/:id` endpoint returning a single user by ID.
// 6. Create a middleware function `jsonMiddleware` that:
//    - Sets Content-Type to application/json
//    - Parses JSON body and attaches it to `req.body`
//    - Handles parse errors with 400 response
// 7. Use this middleware on all POST/PUT routes.
// 8. Return proper HTTP status codes (200, 201, 400, 404, 500).
//
// Hints:
// - `res.setHeader('Content-Type', 'application/json');`
// - `res.end(JSON.stringify(data));`
// - Middleware pattern: `(req, res, next) => { ...; next(); }`
// - Collect body in middleware, parse, attach to `req.body`, then call `next()`.
//
// Expected output:
// ```
// GET /api/status -> 200 { "status": "ok", "uptime": 123.45 }
// POST /api/echo with { "message": "hello" } -> 200 { "echo": "hello", "length": 5, ... }
// GET /api/users -> 200 [{ "id": 1, "name": "Alice" }, ...]
// GET /api/users/1 -> 200 { "id": 1, "name": "Alice" }
// GET /api/users/999 -> 404 { "error": "User not found" }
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
 * 1. How do you send JSON responses in Node.js HTTP server?
 * 2. What does middleware do in an HTTP server?
 * 3. What status code should you return for a successful POST creation?
 *
 * MCQs
 * 1. To send JSON response:
 *    A) res.json()  B) res.end(JSON.stringify(obj))  C) res.send(obj)  D) res.writeJSON()
 * 2. Status 201 means:
 *    A) OK  B) Created  C) No Content  D) Bad Request
 * 3. Middleware pattern signature:
 *    A) (req, res)  B) (req, res, next)  C) (req, next)  D) (res, next)
 */
