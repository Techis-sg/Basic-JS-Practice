/**
 * THEORY
 * - Databases store persistent data for applications.
 * - Common Node.js database options:
 *   - PostgreSQL: powerful relational DB, use `pg` package.
 *   - SQLite: lightweight file-based DB, use `better-sqlite3`.
 *   - MongoDB: NoSQL document DB, use `mongodb` or `mongoose`.
 * - Connection patterns: single connection, connection pool, ORM/ODM.
 * - Always close connections gracefully on shutdown.
 * - Use parameterized queries to prevent SQL injection.
 *
 * Run: node 12-databases.js
 */

// TASK
// 1. Install `better-sqlite3` if not already installed (document the command).
// 2. Create an SQLite database file `app.db` in the same directory.
// 3. Create a `users` table with columns: `id` (INTEGER PRIMARY KEY), `name` (TEXT), `email` (TEXT), `created_at` (TEXT).
// 4. Insert 3 sample users.
// 5. Query all users and log them.
// 6. Query a single user by ID.
// 7. Update a user's email by ID.
// 8. Delete a user by ID.
// 9. Use parameterized queries for all operations.
// 10. Close the database connection gracefully.
//
// Hints:
// - `const Database = require('better-sqlite3');`
// - `const db = new Database('app.db');`
// - `db.exec('CREATE TABLE IF NOT EXISTS users (...)');`
// - `db.prepare('INSERT INTO users (name, email) VALUES (?, ?)').run('Alice', 'alice@example.com');`
// - `db.prepare('SELECT * FROM users').all();`
// - `db.prepare('SELECT * FROM users WHERE id = ?').get(id);`
// - `db.prepare('UPDATE users SET email = ? WHERE id = ?').run(newEmail, id);`
// - `db.prepare('DELETE FROM users WHERE id = ?').run(id);`
// - `db.close();`
//
// Expected output:
// ```
// Created table users
// Inserted user: Alice
// All users: [{ id: 1, name: 'Alice', ... }, ...]
// User 1: { id: 1, name: 'Alice', ... }
// Updated user 1's email
// Deleted user 1
// Database closed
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
 * 1. What is the difference between SQL and NoSQL databases?
 * 2. Why use parameterized queries?
 * 3. What is a connection pool?
 *
 * MCQs
 * 1. SQLite is:
 *    A) server-based  B) file-based  C) NoSQL  D) cloud-only
 * 2. `better-sqlite3` is:
 *    A) ORM  B) synchronous SQLite library  C) query builder  D) migration tool
 * 3. Parameterized queries prevent:
 *    A) slow queries  B) SQL injection  C) deadlocks  D) memory leaks
 */
