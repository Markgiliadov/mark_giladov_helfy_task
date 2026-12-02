 Task Manager App

You can add, edit, delete and complete tasks, and filter them. The tasks are shown in an endless carousel.

Backend Setup
1. cd backend
2. npm install
3. npm start (runs on port 4000)

Frontend Setup
1. cd frontend
2. npm install
3. npm start (runs on port 3000)

Need to run the backend first. Node 20.19 or newer is needed because of Vite.

API Endpoints
- GET /api/tasks - get all tasks
- POST /api/tasks - create new task
- PUT /api/tasks/:id - update a task
- DELETE /api/tasks/:id - delete a task
- PATCH /api/tasks/:id/toggle - toggle task completed

Task object:

{
  "id": 1,
  "title": "Write the README",
  "description": "Setup steps and API docs",
  "completed": false,
  "createdAt": "2026-12-02T19:30:47.504Z",
  "priority": "low"
}


POST and PUT get `title`, `description` and `priority` in the body. PUT can also get `completed`.
- title is required, max 100 chars
- description is optional, max 500 chars
- priority can be low, medium or high (default is medium)

Status codes:
- 200 - ok
- 201 - task created
- 204 - task deleted
- 400 - validation error, bad id or bad JSON
- 404 - task or route not found
- 500 - server error

