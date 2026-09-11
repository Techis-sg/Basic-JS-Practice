/**
 * THEORY
 * - Routing maps request paths and methods to handlers.
 * - Basic routing: check `req.method` and `req.url`.
 * - RESTful conventions: GET (read), POST (create), PUT (update), DELETE (delete).
 * - Path parameters: `/users/123` where `123` is an ID.
 * - Query parameters: `?key=value` pairs after `?` in URL.
 * - Middleware concept: functions that run before handlers (auth, logging, etc.).
 *
 * Run: node 12-routing.js
 */

// TASK
// 1. Create an HTTP server with a simple router object:
//    ```javascript
//    const routes = {
//      'GET /': homeHandler,
//      'GET /users': getUsersHandler,
//      'POST /users': createUserHandler,
//      'GET /users/:id': getUserHandler,
//      'DELETE /users/:id': deleteUserHandler,
//    };
//    ```
// 2. Implement `homeHandler` returning "Home Page".
// 3. Implement `getUsersHandler` returning a JSON array of users.
// 4. Implement `createUserHandler` that reads the request body and adds a user.
//    - For simplicity, parse body as `{ name: string }` from raw chunks.
// 5. Implement `getUserHandler` that extracts `:id` from URL and returns that user.
// 6. Implement `deleteUserHandler` that removes user by `:id`.
// 7. Add a middleware function that logs every request before routing.
// 8. Return 404 for unmatched routes and 405 for wrong methods.
//
// Hints:
// - Match route: `${req.method} ${req.url.split('?')[0]}`.
// - Extract `:id`: `const id = req.url.split('/')[2];`.
// - Collect body chunks: `let body = ''; req.on('data', chunk => body += chunk); req.on('end', () => JSON.parse(body));`.
// - Keep users in memory: `let users = [{ id: 1, name: 'Alice' }];`.
//
// Expected output:
// ```
// GET / -> 200 "Home Page"
// GET /users -> 200 "[{id:1,name:'Alice'}]"
// POST /users with {name: Bob} -> 201 "{id:2,name:'Bob'}"
// GET /users/1 -> 200 "{id:1,name:'Alice'}"
// DELETE /users/1 -> 204
// GET /unknown -> 404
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
 * 1. What is routing in HTTP servers?
 * 2. What are RESTful HTTP methods?
 * 3. What is middleware in the context of web servers?
 *
 * MCQs
 * 1. GET method is used for:
 *    A) creating  B) reading  C) updating  D) deleting
 * 2. Path parameter `/users/:id` matches:
 *    A) /users  B) /users/123  C) /users?id=123  D) /123
 * 3. Middleware runs:
 *    A) after handler  B) before handler  C) never  D) on error only
 */
