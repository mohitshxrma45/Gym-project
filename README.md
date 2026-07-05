# FitAI Coach

FitAI Coach is a full-stack fitness and nutrition web application built with React, Tailwind CSS, Framer Motion, Node.js, Express, and MongoDB. It includes authentication, workout and meal planning, progress tracking, AI chat, and an admin management panel.

## Folder Structure

- `backend/` - Express API server, MongoDB models, routes, and AI integration
- `frontend/` - React application built with Vite, Tailwind CSS, and Recharts
- `.gitignore` - global ignore rules

## Backend Setup

1. Navigate to `backend`:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create `.env` from `.env.example` and set values:
   ```bash
   cp .env.example .env
   ```
   Example values:
   ```env
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/fitai-coach
   JWT_SECRET=your_jwt_secret_here
   JWT_EXPIRES_IN=7d
   OPENAI_API_KEY=
   AI_MODEL=gpt-4o-mini
   ```
4. Seed sample data and admin account:
   ```bash
   npm run seed
   ```
5. Start the backend server:
   ```bash
   npm run dev
   ```

## Frontend Setup

1. Navigate to `frontend`:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create `.env` from `.env.example` if needed:
   ```bash
   cp .env.example .env
   ```
4. Start the frontend app:
   ```bash
   npm run dev
   ```

## Running the Application

- Backend: `http://localhost:5000`
- Frontend: `http://localhost:5173`

If frontend API requests fail, ensure the backend is running and the proxy is configured in `frontend/vite.config.js`.

## Authentication

Use the seeded admin account after sample data import:

- Email: `admin@fitai.com`
- Password: `admin123`

## Features

- Registration and login with JWT auth
- Secure password hashing with bcrypt
- Profile management with BMI calculator
- Workout plan generation and exercise library
- Nutrition plan generation with meal breakdown
- Progress tracker with charts and entry form
- AI chatbot powered by OpenAI or fallback mock responses
- Admin panel for users, exercises, and analytics

## Deployment

### Backend

- Ensure environment variables are set in production
- Build a production-ready Node environment
- Use process managers like PM2 or Docker
- Connect to a managed MongoDB instance

### Frontend

- Build the app:
  ```bash
  npm run build
  ```
- Deploy `dist/` to any static hosting service
- Configure API host if not using proxy

## Notes

- If `OPENAI_API_KEY` is not provided, the app uses a fallback mock AI service.
- The frontend uses Tailwind CSS and Framer Motion for a polished responsive interface.
