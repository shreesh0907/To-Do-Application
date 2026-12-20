<div align="center">

# To-Do Application

**A full-stack task manager built around clear, reliable workflows.**

<img src="https://img.shields.io/badge/MERN-111827?style=flat-square&labelColor=1f2937" alt="MERN"/> <img src="https://img.shields.io/badge/React-111827?style=flat-square&labelColor=1f2937" alt="React"/> <img src="https://img.shields.io/badge/Express-111827?style=flat-square&labelColor=1f2937" alt="Express"/> <img src="https://img.shields.io/badge/MongoDB-111827?style=flat-square&labelColor=1f2937" alt="MongoDB"/>

</div>

---

## Features

- Create and view tasks
- Update task details and completion status
- Delete tasks
- Clear loading, empty, validation, and API error states
- Separate frontend and backend applications

## Tech stack

| Layer | Technologies |
| --- | --- |
| Frontend | React, Vite, React Router, Tailwind CSS |
| Backend | Node.js, Express |
| Database | MongoDB, Mongoose |

## Project structure

```text
To-Do-Application/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── tests/
│   ├── index.js
│   └── package-lock.json
└── frontend/
    └── src/
        ├── components/
        ├── contexts/
        └── App.jsx
```

## Getting started

Requirements: Node.js 22 (or a recent Node.js release with built-in `--watch` support), npm, and MongoDB.

### Backend

Copy `backend/.env.example` to `backend/.env` and set your MongoDB connection string:

```env
PORT=2108
MONGO_URI=mongodb://127.0.0.1:27017/todo
```

Then install the locked dependencies and start the API:

```bash
cd backend
npm ci
npm run dev
```

The API listens on `http://localhost:2108` by default. The server waits for MongoDB to connect before it begins accepting requests.

### Frontend

Copy `frontend/.env.example` to `frontend/.env`:

```env
VITE_API_URL=http://localhost:2108
```

In a second terminal:

```bash
cd frontend
npm ci
npm run dev
```

Open the Vite development URL printed in the terminal. The frontend calls the backend using `VITE_API_URL`; update it if your API is hosted elsewhere.

## API overview

All routes are mounted under `/api/todos`.

| Method | Route | Purpose |
| --- | --- | --- |
| GET | `/api/todos` | List tasks |
| POST | `/api/todos` | Create a task |
| PATCH | `/api/todos/:id` | Update title, description, or completion |
| DELETE | `/api/todos/:id` | Delete a task |

## Development checks

- Backend syntax: checked in GitHub Actions.
- Backend tests: `cd backend && npm test`.
- Frontend lint: `cd frontend && npm run lint`.
- Frontend production build: `cd frontend && npm run build`.

Keep database credentials in local environment files. Do not commit real secrets.

---

Built by Shreesh Pandey.

