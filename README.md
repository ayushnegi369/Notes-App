# Task Management System

A complete full-stack task management application with user authentication and CRUD operations for tasks.

## Project Structure

```
task-management-system/
├── backend/          # Node.js + TypeScript + Express API
└── frontend/         # Next.js + TypeScript Frontend
```

## Features

### Backend API
- ✅ User authentication with JWT (Access Token + Refresh Token)
- ✅ Password hashing with bcrypt
- ✅ Full CRUD operations for tasks
- ✅ Pagination, filtering, and searching
- ✅ TypeScript for type safety
- ✅ Prisma ORM for database management

### Frontend (Next.js)
- ✅ User authentication pages (Login/Register)
- ✅ JWT token management with automatic refresh
- ✅ Task dashboard with filtering and searching
- ✅ Responsive design (mobile and desktop)
- ✅ Toast notifications
- ✅ Full CRUD operations for tasks

## Quick Start

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
```

Edit `.env` and configure:
- `DATABASE_URL`: PostgreSQL connection string
- `JWT_ACCESS_SECRET`: Secret for access tokens
- `JWT_REFRESH_SECRET`: Secret for refresh tokens
- `JWT_ACCESS_EXPIRES_IN`: Access token expiration (default: 15m)
- `JWT_REFRESH_EXPIRES_IN`: Refresh token expiration (default: 7d)
- `PORT`: Server port (default: 3001)
- `FRONTEND_URL`: Frontend URL (default: http://localhost:3000)

4. Set up the database:
```bash
npx prisma generate
npx prisma migrate dev
```

5. Run the server:
```bash
npm run dev
```

The API will be available at `http://localhost:3001`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.local.example .env.local
```

Edit `.env.local` and configure:
- `NEXT_PUBLIC_API_URL`: Backend API URL (default: http://localhost:3001)

4. Run the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /auth/register` - Register a new user
- `POST /auth/login` - Login user
- `POST /auth/refresh` - Refresh access token
- `POST /auth/logout` - Logout user

### Tasks
- `GET /tasks` - Get all tasks (with pagination, filtering, searching)
- `GET /tasks/:id` - Get single task
- `POST /tasks` - Create new task
- `PATCH /tasks/:id` - Update task
- `PATCH /tasks/:id/toggle` - Toggle task status
- `DELETE /tasks/:id` - Delete task

All task endpoints require authentication (Bearer token in Authorization header).

## Technologies Used

### Backend
- Node.js
- TypeScript
- Express.js
- Prisma ORM
- PostgreSQL
- JWT (jsonwebtoken)
- bcrypt
- express-validator

### Frontend
- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS
- React Hot Toast

## Database Schema

- **User**: id, email, password, createdAt, updatedAt
- **Task**: id, title, description, status, userId, createdAt, updatedAt
- **RefreshToken**: id, token, userId, expiresAt, createdAt

## Security Features

- Password hashing with bcrypt
- JWT-based authentication
- Short-lived access tokens (15 minutes)
- Long-lived refresh tokens (7 days)
- Token refresh mechanism
- Protected routes with authentication middleware

