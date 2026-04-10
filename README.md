# TaskFlow – Task Manager

A full-stack Task Manager application built as a technical assignment.

## Tech Stack

| Layer    | Technology          |
|----------|---------------------|
| Frontend | React 18 + Vite 5   |
| Backend  | Node.js + Express 4 |
| Storage  | In-memory + JSON file persistence |
| Styling  | Vanilla CSS (custom design system) |
| Containerisation | Docker + Docker Compose |

---

## Project Structure

```
task-manager-app/
├── backend/
│   ├── src/
│   │   ├── server.js              # Express app entry point
│   │   ├── routes/tasks.js        # Route definitions
│   │   ├── controllers/taskController.js  # Request handlers
│   │   ├── models/taskModel.js    # In-memory store + file persistence
│   │   └── middleware/validate.js # Input validation middleware
│   ├── data/tasks.json            # Auto-created, persists tasks
│   ├── Dockerfile
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── App.jsx                # Root component, state + handlers
│   │   ├── components/
│   │   │   ├── Header.jsx
│   │   │   ├── TaskForm.jsx       # New task creation with validation
│   │   │   ├── TaskList.jsx       # List with loading/error/empty states
│   │   │   ├── TaskItem.jsx       # Per-task row with inline edit
│   │   │   ├── FilterBar.jsx      # All / Active / Completed tabs
│   │   │   ├── ProgressBar.jsx    # Animated completion progress
│   │   │   └── ToastContainer.jsx # Bottom-right toast notifications
│   │   ├── services/taskService.js # API layer (all fetch calls)
│   │   ├── hooks/useToast.js      # Toast state hook
│   │   ├── utils/formatDate.js    # Relative time formatting
│   │   └── index.css              # Full design system (CSS vars, dark mode)
│   ├── Dockerfile
│   ├── nginx.conf
│   └── package.json
├── docker-compose.yml
├── .gitignore
└── README.md
```

---

## Prerequisites

- **Node.js** v18+ and **npm** v9+ — for local development
- **Docker** and **Docker Compose** — for containerised setup (optional)

---

## Quick Start – Local Development

### 1. Backend

```bash
cd backend
npm install
npm run dev          # starts on http://localhost:5000
# or: npm start      # production mode (no hot-reload)
```

> Requires `nodemon` for `dev` mode (installed as a dev dependency automatically).

### 2. Frontend

Open a **second terminal**:

```bash
cd frontend
npm install
npm run dev          # starts on http://localhost:5173
```

The Vite dev server proxies all `/tasks` requests to `http://localhost:5000`, so no CORS issues during development.

Open **http://localhost:5173** in your browser.

---

## Quick Start – Docker

```bash
# From the project root
docker-compose up --build
```

- Frontend: **http://localhost**  (port 80)
- Backend API: **http://localhost:5000**

Tasks are persisted in `./backend/data/tasks.json` via a Docker volume mount.

---

## API Reference

All responses follow the shape `{ success: boolean, data?: ... , error?: string }`.

| Method | Endpoint       | Description                          | Body                               |
|--------|----------------|--------------------------------------|------------------------------------|
| GET    | `/tasks`       | Return all tasks                     | —                                  |
| GET    | `/tasks?completed=true` | Filter by status            | —                                  |
| POST   | `/tasks`       | Create a new task                    | `{ title: string }`               |
| PATCH  | `/tasks/:id`   | Update title and/or completed status | `{ title?: string, completed?: boolean }` |
| DELETE | `/tasks/:id`   | Delete a task                        | —                                  |

### Example

```bash
# Create
curl -X POST http://localhost:5000/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"Buy groceries"}'

# Complete
curl -X PATCH http://localhost:5000/tasks/<id> \
  -H "Content-Type: application/json" \
  -d '{"completed":true}'

# Delete
curl -X DELETE http://localhost:5000/tasks/<id>
```

---

## Features

### Core (all required items)
- [x] Display list of tasks
- [x] Add new task via form
- [x] Mark task as completed (toggle checkbox)
- [x] Delete task
- [x] Loading skeleton states
- [x] Error state with message
- [x] Backend validation with descriptive error responses
- [x] Clean JSON API responses (`{ success, data, error }`)

### Bonus
- [x] **Filter tasks** by All / Active / Completed
- [x] **Edit task title** inline (double-click title or click ✎ icon)
- [x] **Persist tasks** to `data/tasks.json` – survives server restarts
- [x] **Docker setup** with `docker-compose.yml`
- [x] **Progress bar** showing completion percentage
- [x] **Toast notifications** for all actions
- [x] **Optimistic updates** with rollback on error
- [x] **Relative timestamps** (e.g. "just now", "3h ago")

---

## Assumptions & Trade-offs

1. **Storage**: Used JSON file persistence instead of a database. This is sufficient for the assignment scope and avoids infrastructure setup overhead. The file is written synchronously on every mutation — acceptable for this scale; a real app would use a proper DB.

2. **State management**: Used React's built-in `useState`/`useEffect` and `useCallback`. No external state library (Redux/Zustand) was needed at this scale.

3. **Filter implementation**: Filtering is done server-side via a query param (`?completed=true/false`). This matches real-world API patterns even though client-side filtering would also work at this scale.

4. **Optimistic updates**: Toggle and delete are applied immediately in the UI, then confirmed by the API with rollback on failure. This makes the app feel instant.

5. **Authentication**: Not implemented — out of scope per the assignment.

6. **Testing**: Not included to stay within the 1–2 hour scope. The code structure (services, controllers, models separated) makes unit testing straightforward to add.

---

## Development Notes

- Backend runs on port **5000**, frontend dev server on **5173**.
- The Vite proxy handles `/tasks` → `http://localhost:5000` in development.
- In Docker, nginx proxies `/tasks` to the `backend` service.
- Tasks persist in `backend/data/tasks.json`, which is git-ignored.
