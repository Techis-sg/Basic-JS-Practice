/**
 * THEORY
 * - TypeScript adds static types to JavaScript.
 * - Node.js can run TypeScript via:
 *   1. Native execution (experimental, `--experimental-strip-types` or `--experimental-sqlite` in newer versions).
 *   2. Transpilation with `tsc` (TypeScript compiler) to JS, then run with Node.
 *   3. Using a runner like `tsx` or `ts-node` that compiles on the fly.
 * - `tsconfig.json` configures TypeScript compilation.
 * - Common tsconfig options: `target`, `module`, `outDir`, `rootDir`, `strict`.
 * - Types: primitive types, arrays, objects, interfaces, enums, generics.
 *
 * Run: node 11-typescript-basics.js
 * Note: This file demonstrates TypeScript concepts in JS comments. For actual TS execution, install tsx/ts-node.
 */

// TASK
// 1. Write TypeScript-like type annotations in comments for these JS values:
//    - `const name: string = "Alice"`
//    - `const age: number = 30`
//    - `const isActive: boolean = true`
//    - `const scores: number[] = [1, 2, 3]`
//    - `const user: { name: string; age: number } = { name: "Alice", age: 30 }`
// 2. Create a function with TypeScript-like types in comments:
//    ```typescript
//    function greet(name: string, age: number): string {
//      return `Hello ${name}, you are ${age}`;
//    }
//    ```
// 3. Write an interface in comments for a User object.
// 4. Explain the difference between `interface` and `type` in comments.
// 5. Show how to configure `tsconfig.json` for a Node.js project in comments.
// 6. If you have `tsx` installed, show the command to run a `.ts` file directly.
// 7. If you have `tsc` installed, show the command to compile a `.ts` file to `.js`.
//
// Hints:
// - Type annotations: `: type` after variable/parameter.
// - Return type: `: returnType` after parameter list.
// - Interface: `interface Name { prop: type; }`
// - Type: `type Name = { prop: type; }`
//
// Expected output:
// ```
// Types: string, number, boolean, number[], { name: string; age: number }
// Greet: Hello Alice, you are 30
// Interface: { id: number; name: string; email: string }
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
 * 1. What is TypeScript and why use it with Node.js?
 * 2. What are the main ways to run TypeScript in Node.js?
 * 3. What is the difference between interface and type in TypeScript?
 *
 * MCQs
 * 1. TypeScript adds:
 *    A) performance  B) static types  C) new syntax  D) runtime
 * 2. `tsc` is:
 *    A) runtime  B) TypeScript compiler  C) linter  D) bundler
 * 3. To run TS directly with Node (experimental):
 *    A) --typescript  B) --experimental-strip-types  C) --ts  D) --allow-typescript
 */
