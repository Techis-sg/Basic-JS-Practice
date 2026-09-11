/**
 * THEORY
 * - Node.js is a JavaScript runtime built on Chrome's V8 engine.
 * - It lets you run JS outside the browser, on the server or locally.
 * - Key difference from browser: Node has no DOM/window; it provides server-side APIs like `process`, `fs`, `http`, etc.
 * - Node uses an event-driven, non-blocking I/O model.
 *
 * Run: node 01-what-is-node.js.js
 */

// TASK
// 1. Log a message explaining what Node.js is in your own words.
// 2. Log the current Node.js version using `process.version`.
// 3. Log the current platform using `process.platform`.
// 4. Log one way Node.js differs from browser JavaScript.
// 5. Log the execution mode using `process.release.name`.
//
// Hints:
// - Use `console.log()`.
// - `process` is a global object; no import required.
//
// Expected output (values will vary by machine):
// ```
// Node.js is ...
// Version: v20.x.x
// Platform: win32
// Difference: Node has no window or document; browsers have DOM.
// Release: node
// ```

// ============================================================
// WRITE YOUR CODE BELOW
// ============================================================
console.log("Node.js is a JavaScript runtime that allows you to run JavaScript code outside of a web browser, typically on a server or locally.");
console.log("Version:", process.version);
console.log("Platform:", process.platform);
console.log("Difference: Node.js does not have a window or document object, while browsers provide a DOM for interacting with web pages.");
console.log("Release:", process.release.name);



// ============================================================
// PROGRESS
// [x] Completed this file
// ============================================================

/**
 * INTERVIEW QUESTIONS
 * 1. What is Node.js?
 * Ans. Node.js is a JavaScript runtime that allows you to run JavaScript code outside of a web browser.
 * 2. What is the V8 engine?
 * Ans. The V8 engine is Google's open-source JavaScript engine that powers Node.js and Chrome. It compiles JavaScript code into machine code for fast execution. It consists of a parser, interpreter, and compiler that work together to execute JavaScript efficiently. It is single threaded and uses an event-driven, non-blocking I/O model to handle concurrent operations.
 * 3. Name one key difference between Node.js and browser JavaScript.
 * Ans. Node.js does not have a window or document object, while browsers provide a DOM for interacting with web pages.
 *
 * MCQs
 * 1. Node.js is built on:
 *    A) SpiderMonkey  ✓B) V8  C) JavaScriptCore  D) Chakra
 * 2. Which object gives you info about the current Node process?
 *    A) window  B) global  ✓C) process  D) system
 * 3. Node.js uses a:
 *    A) blocking I/O model  ✓B) event-driven non-blocking model  C) multi-threaded model  D) synchronous model
 * 4. Which is NOT available in Node.js by default?
 *    A) fs  B) http  ✓C) DOM  D) path
 */
