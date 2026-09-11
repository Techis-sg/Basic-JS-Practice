/**
 * THEORY
 * - Child processes run separate OS processes.
 * - `child_process.spawn(command, args, options)`: streams data, good for large output.
 * - `child_process.exec(command, options, callback)`: buffers output, good for small commands.
 * - `child_process.fork(modulePath, args, options)`: forks a new Node process with IPC channel.
 * - IPC: Inter-Process Communication, allows parent-child message passing.
 * - stdio: stdin, stdout, stderr streams of the child process.
 *
 * Run: node 05-child-processes.js
 */

// TASK
// 1. Use `child_process.exec` to run `node -e "console.log('Hello from exec')"` and log the output.
// 2. Use `child_process.spawn` to run `echo "Hello from spawn"` and log stdout.
// 3. Use `child_process.fork` to run a separate script `child-script.js` that sends a message back.
// 4. In the parent, listen for the message from the forked child and log it.
// 5. Send a message from parent to child and have child respond.
// 6. Demonstrate `exec` with error handling (run a command that fails).
// 7. Show how to pass environment variables to a child process.
// 8. Log the PID of the child process.
//
// Hints:
// - `const { exec, spawn, fork } = require('child_process');`
// - `exec('command', (error, stdout, stderr) => { ... })`
// - `const child = spawn('command', ['args']);`
// - `child.stdout.on('data', data => console.log(data.toString()));`
// - Forked child uses `process.on('message', msg => { ... })` and `process.send({ ... })`.
//
// Expected output:
// ```
// Exec output: Hello from exec
// Spawn output: Hello from spawn
// Child message: { type: 'greeting', text: 'Hello from child' }
// Parent message: { type: 'response', text: 'Hi parent' }
// Error: Command failed...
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
 * 1. What is a child process in Node.js?
 * 2. What is the difference between exec and spawn?
 * 3. What is IPC in the context of child processes?
 *
 * MCQs
 * 1. `exec` buffers:
 *    A) stdin  B) stdout/stderr  C) nothing  D) memory
 * 2. `fork` creates:
 *    A) thread  B) new Node process  C) stream  D) promise
 * 3. IPC allows:
 *    A) HTTP requests  B) parent-child messaging  C) file access  D) database queries
 */
