# Scheduled Class Slot Booking System (MERN)

A MERN stack web app: MongoDB, Express, React, Node.js.

## Project structure

- `backend/` – Node.js + Express API, MongoDB, JWT auth
- `frontend/` – React (Vite) app with Login and Sign Up pages

## Setup

### Backend

```bash
cd backend
cp .env.example .env
# Edit .env: set MONGODB_URI and JWT_SECRET if needed
npm install
npm run dev
```

Server runs at `http://localhost:5000`. Ensure MongoDB is running locally or set `MONGODB_URI` in `.env`.

### Frontend

```bash
cd frontend
npm install
npm run dev
```

App runs at `http://localhost:5173`. Login and Sign Up pages match the provided Figma design.

## Environment (backend)

| Variable     | Description                    | Default                    |
|-------------|--------------------------------|----------------------------|
| PORT        | Server port                    | 5000                       |
| MONGODB_URI | MongoDB connection string      | mongodb://localhost:27017/booking-system |
| JWT_SECRET  | Secret for JWT signing         | (set in .env)              |

## API

- `POST /api/auth/login` – body: `{ "email", "password" }`
- `POST /api/auth/signup` – body: `{ "firstName", "lastName", "email", "contactCountryCode", "contactNumber", "password", "confirmPassword" }`
