# Task API

A simple task management API built with Express + MongoDB.

## Setup
```bash
npm install
npm start
```

## Endpoints
- POST /api/auth/register — Register a new user
- POST /api/auth/login — Login and get JWT token
- GET /api/tasks — List all tasks
- POST /api/tasks — Create a task
- PUT /api/tasks/:id — Update a task
- DELETE /api/tasks/:id — Delete a task
- GET /api/tasks/search?q=term — Search tasks
