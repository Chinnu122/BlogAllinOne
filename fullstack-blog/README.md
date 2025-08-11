# Fullstack Blog — News | Entertainment | Free Courses | Tech & Earnings

This repo contains a minimal frontend (React + Vite) and backend (Node + Express + MongoDB) scaffold.
Follow `.env.example` in `backend` to configure environment variables.

## Quick start

1. Backend
   - cd backend
   - npm install
   - cp .env.example .env and edit
   - npm run dev

2. Frontend
   - cd frontend
   - npm install
   - npm run dev

Notes:
- The frontend assumes the backend API is at http://localhost:4000/api by default.
- The shortlink redirect endpoint is at http://localhost:4000/s/:code
