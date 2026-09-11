/**
 * THEORY
 * - Modern JS features essential for Node.js development:
 *   - Arrow functions: `const fn = (a) => a + 1`
 *   - Destructuring: `const { name } = user`
 *   - Spread/rest: `const copy = { ...obj }`, `const sum = (...nums) => nums.reduce((a, b) => a + b, 0)`
 * 1. Spread Syntax (...)
 *      const original = [1, 2];
 *      const cloneAndCombine = [...original, 3, 4];
 * 2. Rest Syntax (...)
        const [first, ...theRest] = ['apple', 'banana', 'cherry'];
        // first = 'apple'
        // theRest = ['banana', 'cherry']
 *   - Template literals: `` `Hello, ${name}!` ``
 *   - Async/await: `const data = await fetch(url)`
 *   - Optional chaining: `user?.address?.city`
 *   - Nullish coalescing: `const val = input ?? 'default'`
 *   - Array methods: `map`, `filter`, `reduce`, `find`, `some`, `every`
 *   - Object shorthand: `const obj = { name, age }`
 *
 * Run: node 13-modern-js-essentials.js
 */

// TASK
// 1. Write an arrow function `double` that takes a number and returns it doubled.
// 2. Use destructuring to extract `name` and `age` from a user object.
// 3. Use template literals to create a greeting string.
// 4. Use spread syntax to merge two objects.
// 5. Use array methods (`map`, `filter`, `reduce`) to:
//    - Filter even numbers from an array
//    - Double each remaining number
//    - Sum them up
// 6. Use optional chaining and nullish coalescing on a nested object.
//
// Hints:
// - `const double = (n) => n * 2`
// - `const { name, age } = { name: 'Alice', age: 30 }`
// - `const merged = { ...obj1, ...obj2 }`
//
// Expected output:
// ```
// Double of 5: 10
// Name: Alice, Age: 30
// Greeting: Hello, Alice!
// Merged: { name: 'Alice', age: 30, city: 'NYC' }
// Filtered and doubled: [4, 8]
// Sum: 12
// City: NYC
// ```

// ============================================================
// WRITE YOUR CODE BELOW
// ============================================================

const double = (n) => n * 2;
console.log("Double of 5:", double(5));

const user = { name: 'Alice', age: 30 };
const { name, age } = user;
console.log(`Name: ${name}, Age: ${age}`);

const greeting = `Hello, ${name}!`;
console.log("Greeting:", greeting);
const merged = { ...user, city: 'NYC' };
console.log("Merged:", merged);
const numbers = [1, 2, 3, 4, 5];
const filteredAndDoubled = numbers
  .filter((n) => n % 2 === 0)
  .map((n) => double(n));
console.log("Filtered and doubled:", filteredAndDoubled);

const sum = filteredAndDoubled.reduce((a, b) => a + b, 0);
console.log("Sum:", sum);
const nestedObj = { user: { address: { city: 'NYC' } } };
const city = nestedObj.user?.address?.city ?? 'Default City';
console.log("City:", city);

// ============================================================
// PROGRESS
// [x] Completed this file
// ============================================================

/**
 * INTERVIEW QUESTIONS
 * 1. What is destructuring in JavaScript?
 * Ans. Destructuring is a syntax that allows extracting values from arrays or properties from objects into distinct variables.
 * 2. What is the difference between spread and rest syntax?
 * Ans. The spread syntax unpacks or expands collections into individual elements, while rest syntax packs or condenses multiple elements into a single collection
 * 3. What does optional chaining (`?.`) do?
 * Ans. Optional chaining allows accessing deeply nested properties without having to explicitly check if each reference in the chain is valid.
 *
 * MCQs
 * 1. Arrow function syntax:
 *    A) function() {}  ✓B) () => {}  C) def() {}  D) lambda {}
 * 2. Template literals use:
 *    A) 'single quotes'  B) "double quotes"  ✓C) `backticks`  D) #hashes
 * 3. Nullish coalescing (`??`) returns the right side when left is:
 *    A) null or undefined  B) 0 or false  C) empty string  ✓D) any falsy value
 */
