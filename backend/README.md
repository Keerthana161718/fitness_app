# Gym App Backend

Simple Express + Mongoose backend for the Gym app frontend.

Getting started:

1. Copy `.env.example` to `.env` and set `MONGODB_URI`.
2. Install dependencies: `npm install` inside `backend`.
3. Run dev server: `npm run dev` (requires `nodemon`) or `npm start`.

API endpoints (default base `http://localhost:5000`):
- `GET /api/user` - get profile
- `PUT /api/user` - update profile
- `GET /api/workouts` - list workouts
- `POST /api/workouts` - create workout
- `GET /api/workouts/:id` - get
- `PUT /api/workouts/:id` - update
- `DELETE /api/workouts/:id` - remove
- `GET /api/diet` - get diet
- `PUT /api/diet` - update diet
- `GET /api/progress` - get progress
- `PUT /api/progress` - update progress
