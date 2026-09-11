# Intermediate Level Practice Project

**Estimated time: 1.5 - 2 hours**

## Project: RESTful JSON API Server

Build a complete JSON API server using the native `http` module. This project combines all intermediate concepts.

### Requirements

1. **Server Setup**
   - Use native `http` module (no Express or other frameworks).
   - Listen on port 3000 (configurable via `PORT` env var).
   - Log all requests with method, path, status, and response time.

2. **Data Model**
   - Store `posts` in memory: `[{ id, title, content, author, createdAt }]`
   - Pre-seed with 3 sample posts.
   - Use auto-incrementing IDs.

3. **Endpoints to Implement**

   | Method | Path | Description | Status |
   |--------|------|-------------|--------|
   | GET | `/api/posts` | List all posts | 200 |
   | GET | `/api/posts/:id` | Get single post | 200/404 |
   | POST | `/api/posts` | Create post | 201/400 |
   | PUT | `/api/posts/:id` | Update post | 200/404/400 |
   | DELETE | `/api/posts/:id` | Delete post | 204/404 |

4. **Features**
   - Request body parsing middleware (JSON).
   - CORS headers on all responses.
   - Input validation (title and content required, non-empty).
   - Proper error handling with meaningful messages.
   - 404 handler for unknown routes.
   - 405 handler for unsupported methods.

5. **Code Structure**
   - Separate handlers for each route.
   - Reusable middleware functions.
   - Utility functions for sending JSON responses.
   - Clean separation of concerns.

### Suggested Structure

```javascript
// Utils
function sendJSON(res, status, data) { ... }
function sendError(res, status, message) { ... }

// Middleware
function corsMiddleware(req, res, next) { ... }
function jsonMiddleware(req, res, next) { ... }
function loggerMiddleware(req, res, next) { ... }

// Handlers
function getPosts(req, res) { ... }
function getPost(req, res) { ... }
function createPost(req, res) { ... }
function updatePost(req, res) { ... }
function deletePost(req, res) { ... }

// Router
const router = {
  'GET /api/posts': getPosts,
  'GET /api/posts/:id': getPost,
  'POST /api/posts': createPost,
  // ...
};

// Server
const server = http.createServer((req, res) => { ... });
```

### Constraints

- Use ONLY the native `http` module. No Express, Fastify, etc.
- Store data in memory (no database).
- Handle all edge cases (missing body, invalid JSON, missing fields, not found).
- Return appropriate HTTP status codes.
- Set proper Content-Type headers.
- Use modern JS (async/await where appropriate, though callbacks are fine for this exercise).

### Stretch Goals (Optional)

- Add query parameter filtering (`?author=Alice`).
- Add pagination (`?page=1&limit=10`).
- Add sorting (`?sort=createdAt&order=desc`).
- Add request logging to a file using `fs`.
- Add a `/health` endpoint.

### Testing Checklist

- [ ] `GET /api/posts` returns all posts
- [ ] `GET /api/posts/1` returns post with ID 1
- [ ] `GET /api/posts/999` returns 404
- [ ] `POST /api/posts` with valid JSON creates a post
- [ ] `POST /api/posts` with missing fields returns 400
- [ ] `PUT /api/posts/1` updates the post
- [ ] `DELETE /api/posts/1` removes the post
- [ ] Unknown paths return 404
- [ ] CORS headers are present
- [ ] Request logging works
- [ ] Server starts on `process.env.PORT || 3000`

### Run Commands

```bash
node project.js
curl http://localhost:3000/api/posts
curl http://localhost:3000/api/posts/1
curl -X POST http://localhost:3000/api/posts -H "Content-Type: application/json" -d "{\"title\":\"Test\",\"content\":\"Content\"}"
```
