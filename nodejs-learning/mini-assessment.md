# Mini Assessment

Complete this assessment after finishing all exercises and projects. It combines coding tasks, interview questions, and MCQs.

## Part 1: Coding Tasks (Do These)

### Task 1: CLI Number Analyzer

Create a file `assessment-task-1.js` that:

1. Reads numbers from command-line arguments (`process.argv`).
2. Calculates and logs: sum, average, min, max, count.
3. Handles invalid numbers gracefully (skip them, log a warning).
4. If no valid numbers are provided, logs "No numbers provided".

**Expected output:**
```bash
node assessment-task-1.js 10 20 30 40 50
# Sum: 150
# Average: 30
# Min: 10
# Max: 50
# Count: 5
```

### Task 2: File Copier with Error Handling

Create a file `assessment-task-2.js` that:

1. Takes source and destination paths from command-line arguments.
2. Copies the source file to destination using streams.
3. Logs success with file size.
4. Handles errors: source not found, permission denied, etc.
5. Validates that both source and destination are provided.

**Expected output:**
```bash
node assessment-task-2.js source.txt dest.txt
# Copied source.txt to dest.txt (1234 bytes)
```

### Task 3: Simple HTTP Router

Create a file `assessment-task-3.js` that:

1. Creates an HTTP server on port 3000.
2. Implements these routes:
   - `GET /` -> "Home"
   - `GET /api/time` -> JSON with current ISO time
   - `POST /api/echo` -> echoes back JSON body with added `timestamp`
   - `GET /api/status` -> JSON with `{ status: "ok", uptime: process.uptime() }`
3. Returns 404 for unknown routes.
4. Logs every request with method, path, status.

**Test with:**
```bash
curl http://localhost:3000/
curl http://localhost:3000/api/time
curl -X POST http://localhost:3000/api/echo -H "Content-Type: application/json" -d '{"msg":"hello"}'
```

### Task 4: Event-Driven Counter

Create a file `assessment-task-4.js` that:

1. Creates an `EventEmitter`.
2. Emits `increment` events with a step value.
3. Has listeners that:
   - Log each increment
   - Maintain a total count
   - Alert when total exceeds 100
4. Emit 20 events with random step values (1-10).
5. Log final total.

## Part 2: Interview Questions (Answer These)

Write your answers in `assessment-answers.md`.

1. What is the Node.js event loop and why is it important?
2. Explain the difference between `process.nextTick()` and `setImmediate()`.
3. What are streams in Node.js and when should you use them?
4. How does the `cluster` module help with scaling?
5. What is the purpose of a `.env` file and why should it be in `.gitignore`?
6. Explain the difference between `fs.readFile` and `fs.createReadStream`.
7. What is middleware in the context of an HTTP server?
8. How do you handle errors in async/await code?
9. What are the security risks of using `eval()` with user input?
10. What is graceful shutdown and how do you implement it?

## Part 3: MCQs (Choose the Best Answer)

Write your answers in `assessment-answers.md`.

1. Which module provides file system operations in Node.js?
   A) `path`  B) `fs`  C) `file`  D) `os`

2. What does `module.exports` do?
   A) Imports a module  B) Exports from a module  C) Runs a module  D) Deletes a module

3. Which HTTP status code means "Not Found"?
   A) 200  B) 301  C) 400  D) 404

4. What is the default module system for `.js` files in Node.js?
   A) ESM  B) CommonJS  C) TypeScript  D) AMD

5. Which method reads a file asynchronously with callbacks?
   A) `fs.readFileSync`  B) `fs.readFile`  C) `fs.read`  D) `fs.open`

6. What does `Promise.all()` do?
   A) Runs promises sequentially  B) Runs promises in parallel and waits for all  C) Runs the first promise only  D) Runs promises randomly

7. Which is a built-in Node.js test runner API?
   A) `jest`  B) `mocha`  C) `node:test`  D) `ava`

8. What is `process.env`?
   A) Array of environment variables  B) Object of environment variables  C) Function to set env vars  D) Module for env vars

9. Which creates a new OS process in Node.js?
   A) `Worker`  B) `cluster.fork`  C) `setTimeout`  D) `EventEmitter`

10. What does `--inspect` flag do?
    A) Runs linter  B) Enables debugger  C) Runs tests  D) Profiles CPU

## Part 4: Quick Code Review

Review this code and identify 3 issues:

```javascript
const http = require('http');
const fs = require('fs');

const server = http.createServer((req, res) => {
  if (req.url === '/') {
    fs.readFile('./index.html', (err, data) => {
      res.writeHead(200);
      res.end(data);
    });
  } else {
    res.writeHead(404);
    res.end('Not Found');
  }
});

server.listen(3000);
```

Issues to look for: error handling, missing headers, event loop blocking, missing content-type, etc.

## Scoring

| Section | Points |
|---------|--------|
| Coding Tasks (4) | 40 (10 each) |
| Interview Questions (10) | 30 (3 each) |
| MCQs (10) | 20 (2 each) |
| Code Review (3 issues) | 10 (3-4 each) |
| **Total** | **100** |

### Grading

- 90-100: Excellent - Ready for intermediate/advanced projects
- 70-89: Good - Review weak areas and practice more
- 50-69: Fair - Revisit exercises and concepts
- Below 50: Needs more practice - Start over with basics

## Self-Check

After completing the assessment:

- [ ] All 4 coding tasks work correctly
- [ ] All 10 interview questions answered
- [ ] All 10 MCQs answered
- [ ] Code review identifies at least 3 issues
- [ ] Total score calculated

## Next Steps

Based on your score:
- **90+**: Move on to Express/Fastify, databases, deployment.
- **70-89**: Strengthen weak areas, rebuild one project from scratch.
- **50-69**: Revisit the relevant level's exercises and projects.
- **<50**: Start over with 01-basic, focus on understanding each concept.
