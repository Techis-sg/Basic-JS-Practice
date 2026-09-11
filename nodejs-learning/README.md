# Node.js Learning + Practice Workspace

**Total estimated time: 6 - 8 hours**

A complete, hands-on Node.js curriculum from beginner to advanced, designed for local use in VS Code.

## Prerequisites

- Node.js 18+ installed (LTS recommended)
- VS Code with JavaScript/Node.js extensions
- Terminal access (PowerShell, Command Prompt, or Git Bash)
- Basic JavaScript knowledge (ES6+)

## Structure

```
nodejs-learning/
├── 01-basic/          # 2 - 2.5 hours
│   ├── 01-what-is-node.js.js
│   ├── 02-installation-and-version.js
│   ├── ...
│   ├── 15-file-system-basics.js
│   └── PROJECT.md
├── 02-intermediate/   # 2.5 - 3 hours
│   ├── 01-async-intro.js
│   ├── ...
│   ├── 18-testing.js
│   └── PROJECT.md
├── 03-advanced/       # 3 - 3.5 hours
│   ├── 01-buffers.js
│   ├── ...
│   ├── 15-production.js
│   └── PROJECT.md
├── README.md          # This file
├── revision-checklist.md
└── mini-assessment.md
```

## How to Use

1. **Start with 01-basic**: Complete each exercise file in order.
2. **Read the theory**: Each file has a theory section at the top.
3. **Complete the task**: Implement the TODO section.
4. **Check yourself**: Answer the interview questions and MCQs.
5. **Mark progress**: Update checkboxes in each level's README.
6. **Build the project**: Complete the PROJECT.md at the end of each level.
7. **Review**: Use `revision-checklist.md` before the final assessment.
8. **Assess**: Complete `mini-assessment.md` to test your knowledge.

## Running Files

```bash
# Run any exercise file
node 01-basic/01-what-is-node.js.js

# Run with environment variables (PowerShell)
$env:NODE_ENV="development"; node 02-intermediate/15-env-variables.js

# Run with environment variables (Git Bash)
NODE_ENV=development node 02-intermediate/15-env-variables.js

# Run tests
node --test 02-intermediate/18-testing.js
node --test --experimental-test-coverage 02-intermediate/18-testing.js
```

## Time Management

| Level | Files | Estimated Time |
|-------|-------|----------------|
| 01-basic | 16 (15 exercises + project) | 2 - 2.5 hours |
| 02-intermediate | 19 (18 exercises + project) | 2.5 - 3 hours |
| 03-advanced | 16 (15 exercises + project) | 3 - 3.5 hours |
| **Total** | **51 files** | **7.5 - 9 hours** |

For a 6-8 hour session, focus on the core exercises and one project. Use stretch goals as time permits.

## Tips

- Don't rush. Understanding is more important than speed.
- Type the code yourself - don't copy-paste solutions.
- Use the Node.js docs: https://nodejs.org/docs
- Use `console.log()` liberally to understand what's happening.
- Debug with `node --inspect filename.js` and Chrome DevTools.
- Check `revision-checklist.md` before the final assessment.

## Curriculum Sources

- Official Node.js Learn: https://nodejs.org/learn
- Node.js Roadmap: https://roadmap.sh/nodejs

## Next Steps After Completion

- Build a larger project (CLI tool, API server, etc.)
- Learn a framework (Express, Fastify, NestJS)
- Explore databases (PostgreSQL, MongoDB)
- Learn testing frameworks (Jest, Vitest)
- Study deployment (Docker, AWS, Vercel)
