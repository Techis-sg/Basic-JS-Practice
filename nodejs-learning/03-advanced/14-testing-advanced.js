/**
 * THEORY
 * - Advanced testing concepts:
 *   - Test doubles: stubs, spies, mocks.
 *   - Mocking with `node:test`: create mock functions.
 *   - Code coverage: measure which lines/branches are tested.
 *   - Integration tests: test multiple components together.
 *   - Test organization: unit vs integration vs e2e.
 *   - `node:test` mocking: replace modules/functions in tests.
 * - Coverage flags: `--experimental-test-coverage`.
 * - Assertions: `assert.strictEqual`, `assert.deepEqual`, `assert.throws`, `assert.rejects`.
 *
 * Run: node --test 14-testing-advanced.js
 */

// TASK
// 1. Import `test`, `describe`, `beforeEach`, `afterEach`, `mock` from `node:test`.
// 2. Create a `UserService` class with methods that depend on a repository.
// 3. Write a test that mocks the repository and verifies service behavior.
// 4. Use `mock.method()` to stub a repository method.
// 5. Verify that the mocked method was called with correct arguments.
// 6. Create a test with `beforeEach` to set up test data.
// 7. Write an integration test that tests the full flow without mocks.
// 8. Use `assert.rejects` to test async error cases.
// 9. Run tests with coverage and analyze the output.
//
// Hints:
// - `const { mock } = require('node:test');`
// - `mock.method(rep, 'findById', { method: () => ({ id: 1, name: 'Alice' }) });`
// - `assert.strictEqual(result.id, 1);`
// - `beforeEach(() => { /* setup */ });`
// - `assert.rejects(async () => { await service.getById(999); }, { message: 'Not found' });`
//
// Expected output:
// ```
// ✔ should return user when found (0.5ms)
// ✔ should throw when user not found (0.2ms)
// ✔ should call repository with correct id (0.1ms)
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
 * 1. What are test doubles and when do you use them?
 * 2. What is the difference between a stub and a mock?
 * 3. What is code coverage?
 *
 * MCQs
 * 1. A mock:
 *    A) returns values  B) verifies behavior  C) replaces everything  D) slows tests
 * 2. Code coverage measures:
 *    A) speed  B) tested lines/branches  C) memory  D) network
 * 3. `beforeEach` runs:
 *    A) after each test  B) before each test  C) once  D) never
 */
