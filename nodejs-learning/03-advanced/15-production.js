/**
 * THEORY
 * - Production-oriented practices for Node.js:
 *   - Graceful shutdown: handle SIGTERM/SIGINT, finish requests, close connections.
 *   - Process signals: SIGTERM, SIGINT, SIGHUP.
 *   - PM2: process manager for production (clustering, logging, monitoring).
 *   - Logging: use structured logging, log levels, external services.
 *   - Health checks: `/health` endpoint for load balancers.
 *   - Environment configuration: 12-factor app principles.
 *   - Error handling: uncaught exceptions, unhandled rejections.
 *   - Security: helmet, rate limiting, input validation, secrets management.
 *   - Monitoring: APM tools, metrics, tracing.
 *   - Docker: containerize Node.js apps.
 *
 * Run: node 15-production.js
 */

// TASK
// 1. Create a simple HTTP server with graceful shutdown:
//    - Listen for SIGTERM and SIGINT
//    - Stop accepting new connections
//    - Wait for existing connections to finish (with timeout)
//    - Close server and exit
// 2. Add global error handlers for:
//    - `uncaughtException`
//    - `unhandledRejection`
// 3. Create a health check endpoint `/health` that returns status.
// 4. Implement a simple request logger with timestamps.
// 5. Add a `/metrics` endpoint that returns:
//    - Memory usage
//    - Uptime
//    - Active connections (approximate)
// 6. Demonstrate environment-based configuration:
//    - Different port for development vs production
//    - Different log levels
// 7. Show how to run with PM2 (document the command).
// 8. Create a basic Dockerfile for the application in comments.
// 9. Document production deployment checklist.
//
// Hints:
// - `process.on('SIGTERM', () => { server.close(() => process.exit(0)); });`
// - `process.on('uncaughtException', err => { logger.error(err); process.exit(1); });`
// - Health check: `res.end(JSON.stringify({ status: 'ok', uptime: process.uptime() }));`
// - Dockerfile: `FROM node:20-alpine`, `WORKDIR /app`, `COPY package*.json`, `RUN npm ci`, `COPY .`, `EXPOSE 3000`, `CMD ["node", "server.js"]`
//
// Expected output:
// ```
// Server started on port 3000
// Health: { status: 'ok', uptime: 123 }
// Metrics: { memory: ..., uptime: ..., connections: 5 }
// Received SIGTERM, shutting down gracefully...
// Server closed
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
 * 1. What is graceful shutdown and why is it important?
 * 2. What is the difference between SIGTERM and SIGINT?
 * 3. What is PM2 and why would you use it?
 *
 * MCQs
 * 1. Graceful shutdown:
 *    A ) kills immediately  B) finishes requests then exits  C) never exits  D) restarts
 * 2. SIGTERM is:
 *    A) keyboard interrupt  B) termination request  C) hangup  D) kill -9
 * 3. PM2 provides:
 *    A) HTTP only  B) process management, clustering, logging  C) database  D) caching
 */
