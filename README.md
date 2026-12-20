# To-Do Application

A full-stack task management application built with the MERN stack. The project connects a React interface to an Express API and MongoDB persistence for managing tasks.

## Features

- Create and view tasks
- Update task details and completion status
- Delete tasks
- Search and filter tasks (where supported by the current UI)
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
│   └── index.js
└── frontend/
    └── src/
        ├── components/
        ├── contexts/
        └── App.jsx
```

## Getting started

### Backend

Create `backend/.env`:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Then:

```bash
cd backend
npm install
npm run dev
```

### Frontend

In a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the Vite development URL printed in the terminal. Configure the frontend API base URL/proxy to match the backend port used locally.

## Development scripts

- Backend: `npm run dev`
- Frontend: `npm run dev`
- Frontend production build: `npm run build`
- Frontend lint: `npm run lint`

## Configuration

Keep database credentials and other private configuration in local environment files. Do not commit real secrets.

---

Built by Shreesh Pandey.
