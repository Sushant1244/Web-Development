This repository contains a full-stack example with a React + Vite frontend and a Node/Express + Sequelize backend using Postgres.

Quick start

- Backend
  - Create `Backend/.env` with DB_NAME, DB_USER, DB_PASSWORD, DB_HOST, DB_PORT, and JWT_SECRET.
  - cd Backend && npm install
  - npm start

- Frontend
  - cd frontend && npm install
  - update `frontend/.env` VITE_API_BASE_URL if backend runs on a non-default port
  - npm run dev

Notes

- The backend runs `sequelize.sync({ alter: true })` on startup (development convenience) so models will create/update tables on connect.
- Register at `/register` on the frontend to create a new user in Postgres.
