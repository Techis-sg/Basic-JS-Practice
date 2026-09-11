/**
 * THEORY
 * - API architecture patterns for scalable Node.js applications:
 *   - Layered architecture: routes -> controllers -> services -> repositories -> DB.
 *   - Middleware: functions that process requests before handlers.
 *   - Dependency injection: passing dependencies rather than importing directly.
 *   - Repository pattern: abstract data access logic.
 *   - Service layer: business logic separate from HTTP handling.
 *   - Error handling middleware: centralized error processing.
 *   - Validation middleware: validate input before processing.
 *   - Logging middleware: log requests/responses.
 *
 * Run: node 13-api-architecture.js
 */

// TASK
// 1. Create a simple layered API structure with:
//    - `routes.js` - route definitions
//    - `controllers.js` - request handlers
//    - `services.js` - business logic
//    - `repositories.js` - data access
//    - `middlewares.js` - shared middleware
// 2. Implement a `UserService` with methods: `getAll()`, `getById(id)`, `create(data)`, `update(id, data)`, `delete(id)`.
// 3. Implement a `UserRepository` that uses an in-memory array (or SQLite if you did 12-databases.js).
// 4. Create middleware for: logging, error handling, JSON parsing, CORS.
// 5. Wire everything together in `server.js` using the native `http` module.
// 6. Demonstrate dependency injection by passing repository to service.
// 7. Show how adding a new route requires only adding to routes and controller, not touching server core.
// 8. Return proper HTTP status codes from controllers.
//
// Hints:
// - Service calls repository, controller calls service.
// - Middleware signature: `(req, res, next) => { ...; next(); }`
// - Error middleware has 4 params: `(err, req, res, next)`.
// - Repository returns plain data, service adds business logic.
//
// Expected structure:
// ```
// server.js -> routes -> controller -> service -> repository -> DB
// Middleware runs before controller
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
 * 1. What is layered architecture in Node.js APIs?
 * 2. What is the purpose of a service layer?
 * 3. What is dependency injection?
 *
 * MCQs
 * 1. Middleware signature:
 *    A) (req, res)  B) (req, res, next)  C) (req, next)  D) (res, next)
 * 2. Service layer contains:
 *    A) HTTP logic  B) business logic  C) DB queries  D) routing
 * 3. Repository pattern abstracts:
 *    A) HTTP  B) data access  C) logging  D) validation
 */
