/**
 * THEORY
 * - Run a script with `node filename.js`.
 * - `console.log()` prints to stdout.
 * - Use `process.exit(code)` to exit manually (0 = success, non-zero = error).
 * - `process.cwd()` returns current working directory.
 * - `process.argv` is an array of command-line arguments.
 *
 * Run: node 03-running-scripts.js
 */

// TASK
// 1. Create a script that prints:
//    - A welcome message
//    - The current working directory
//    - The filename of the current script (hint: `__filename`)
//    - The directory name of the current script (hint: `__dirname`)
// 2. Print the first two elements of `process.argv` separately.
// 3. Exit the process with code 0 after all logs.
//
// Hints:
// - `__filename` and `__dirname` are Node-specific globals.
// - `process.argv[0]` is usually 'node', `process.argv[1]` is the script path.
//
// Expected output:
// ```
// Welcome to Node.js!
// Current working directory: D:\Code\Nodejs_Practice\nodejs-learning\01-basic
// Current file: D:\Code\Nodejs_Practice\nodejs-learning\01-basic\03-running-scripts.js
// Current dir: D:\Code\Nodejs_Practice\nodejs-learning\01-basic
// Arg 0: node
// Arg 1: D:\...\03-running-scripts.js
// ```

// ============================================================
// WRITE YOUR CODE BELOW
// ============================================================

console.log("Welcome to Node.js!");
console.log("Current working directory:", process.cwd());
console.log("Current file:", __filename);
console.log("Current dir:", __dirname);

console.log("Arg 0:", process.argv[0]);
console.log("Arg 1:", process.argv[1]);

process.exit(0);



// ============================================================
// PROGRESS
// [x] Completed this file
// ============================================================

/**
 * INTERVIEW QUESTIONS
 * 1. How do you run a Node.js script?
 * Ans. You can run a Node.js script using the command `node filename.js` in the terminal or command prompt.
 * 2. What are `__filename` and `__dirname`?
 * Ans. `__filename` is a Node.js global variable that contains the absolute path of the current script file, while `__dirname` contains the absolute path of the directory that contains the current script file.
 * 3. What does `process.exit(0)` mean?
 * Ans. `process.exit(0)` is a method that terminates the Node.js process with an exit code of 0, indicating successful completion. A non-zero exit code indicates an error or abnormal termination.
 *
 * MCQs
 * 1. Which runs a Node script?
 *    A) run node.js  ✓B) node script.js  C) js node  D) execute node
 * 2. `__dirname` gives:
 *    A) filename  B) directory name  ✓C) full path  D) extension
 * 3. `process.exit(1)` means:
 *    A) Success  ✓B) Error  C) Restart  D) Pending
 */
