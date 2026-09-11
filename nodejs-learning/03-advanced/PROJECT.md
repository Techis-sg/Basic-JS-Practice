# Advanced Level Practice Project

**Estimated time: 2 - 2.5 hours**

## Project: Production-Ready REST API Server

Build a complete REST API server that demonstrates advanced Node.js concepts.

### Requirements

1. **Server Architecture**
   - Use native `http` module (no frameworks).
   - Implement layered architecture: routes -> controllers -> services -> repositories.
   - Use middleware for: logging, CORS, JSON parsing, error handling, rate limiting.
   - Support environment variables for configuration.

2. **Data Layer**
   - Use SQLite with `better-sqlite3` for persistence.
   - Create tables for `users` and `posts`.
   - Use parameterized queries everywhere.
   - Implement repository pattern for data access.

3. **API Endpoints**

   **Users:**
   - `GET /api/users` - list users (with pagination)
   - `GET /api/users/:id` - get user by ID
   - `POST /api/users` - create user (validate input)
   - `PUT /api/users/:id` - update user
   - `DELETE /api/users/:id` - delete user

   **Posts:**
   - `GET /api/posts` - list posts (with author name via JOIN)
   - `GET /api/posts/:id` - get post by ID
   - `POST /api/posts` - create post (requires user)
   - `PUT /api/posts/:id` - update post
   - `DELETE /api/posts/:id` - delete post

4. **Advanced Features**
   - Input validation middleware.
   - Rate limiting (in-memory, per IP).
   - Request/response logging with timestamps.
   - Error handling middleware with proper status codes.
   - Health check endpoint `/health`.
   - Metrics endpoint `/metrics` (memory, uptime, request count).
   - Graceful shutdown on SIGTERM/SIGINT.
   - Uncaught exception handling.

5. **Testing**
   - Write unit tests for service layer using `node:test`.
   - Mock repository in service tests.
   - Write integration tests for API endpoints.
   - Run with coverage.

6. **Code Quality**
   - Modern JS (ES6+, async/await).
   - Clear separation of concerns.
   - Error handling everywhere.
   - Meaningful variable/function names.
   - Comments explaining non-obvious logic.

### Suggested File Structure

```
project/
├── server.js          # Main server entry point
├── routes.js          # Route definitions
├── controllers.js     # Request handlers
├── services.js        # Business logic
├── repositories.js    # Data access
├── middlewares.js      # Middleware functions
├── utils.js           # Helper functions
├── config.js          # Configuration from env vars
├── database.js        # Database connection
├── app.js             # App initialization
└── tests/
    ├── services.test.js
    └── routes.test.js
```

### Constraints

- Use native `http` module only.
- Use `better-sqlite3` for database.
- All file I/O must handle errors.
- No hardcoded secrets or credentials.
- Return proper HTTP status codes.
- Log all requests with method, path, status, and response time.

### Stretch Goals (Optional)

- Add JWT authentication.
- Add input sanitization.
- Add request validation with Zod.
- Add caching layer.
- Add OpenAPI/Swagger documentation.
- Add Dockerfile and docker-compose.yml.

### Testing Checklist

- [ ] Server starts on configured port
- [ ] All CRUD operations work for users and posts
- [ ] Validation returns 400 for invalid input
- [ ] Rate limiting blocks excessive requests
- [ ] Health check returns 200
- [ ] Metrics endpoint returns data
- [ ] Graceful shutdown works
- [ ] Error handling returns proper status codes
- [ ] Tests pass with coverage > 80%
- [ ] Logging shows request details

### Run Commands

```bash
# Install dependencies
npm install better-sqlite3

# Run server
node server.js

# Run tests with coverage
node --test --experimental-test-coverage tests/

# Test endpoints
curl http://localhost:3000/health
curl http://localhost:3000/api/users
curl -X POST http://localhost:3000/api/users -H "Content-Type: application/json" -d "{\"name\":\"Alice\",\"email\":\"alice@example.com\"}"
```
