# Basic Level Practice Project

**Estimated time: 1 - 1.5 hours**

## Project: CLI Todo Manager

Build a simple command-line Todo Manager that uses everything you've learned in the basic level.

### Requirements

1. **CLI Interface**
   - Accept commands from command-line arguments (e.g., `node project.js add "Buy milk"`, `node project.js list`, `node project.js delete 1`)
   - Use `process.argv` to parse commands
   - Show usage instructions if no command is provided

2. **Data Persistence**
   - Store todos in a JSON file (`todos.json`) using the File System module
   - Load todos on startup
   - Save todos after every change
   - Create the file if it doesn't exist

3. **Commands to Implement**
   - `add <task>` - Add a new todo with auto-incrementing ID
   - `list` - Show all todos with their IDs and status
   - `done <id>` - Mark a todo as completed
   - `delete <id>` - Delete a todo
   - `clear` - Delete all completed todos
   - `help` - Show available commands

4. **Features**
   - Each todo has: `id` (number), `task` (string), `done` (boolean), `createdAt` (ISO string)
   - Validate that task text is not empty when adding
   - Validate that ID exists when marking done/deleting
   - Show meaningful error messages

5. **Code Quality**
   - Use modern JS (arrow functions, destructuring, template literals)
   - Separate concerns: use functions for each operation
   - Use try/catch for file operations
   - Log appropriate messages (success/error)

### Suggested Structure

```javascript
// Helper functions
function loadTodos() { ... }
function saveTodos(todos) { ... }
function addTodo(task) { ... }
function listTodos() { ... }
function markDone(id) { ... }
function deleteTodo(id) { ... }
function clearCompleted() { ... }
function showHelp() { ... }

// Command router
const command = process.argv[2];
const arg = process.argv[3];

switch (command) {
  case 'add': ...
  case 'list': ...
  // etc.
}
```

### Constraints

- Use CommonJS (`require`/`module.exports`) or ESM - your choice
- Store todos in `todos.json` in the same directory as the script
- Handle edge cases: empty task, invalid ID, missing file
- Exit with appropriate codes (0 for success, 1 for error)

### Stretch Goals (Optional)

- Add `edit <id> <new task>` command
- Add priority levels (high/medium/low)
- Add due dates
- Add filtering (`list --done`, `list --pending`)

### Testing Checklist

- [ ] `node project.js` shows help
- [ ] `node project.js add "Task 1"` creates todo
- [ ] `node project.js list` shows all todos
- [ ] `node project.js done 1` marks first todo done
- [ ] `node project.js delete 1` removes first todo
- [ ] `node project.js clear` removes completed todos
- [ ] Invalid commands show error messages
- [ ] todos.json is created and updated correctly

### Run Commands

```bash
node project.js
node project.js add "Buy groceries"
node project.js list
node project.js done 1
node project.js delete 1
node project.js clear
```
