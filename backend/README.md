# Task Management Backend API

A secure REST API for task management built with Node.js, TypeScript, Express, and Prisma.

## Features

- User authentication with JWT (Access Token + Refresh Token)
- Password hashing with bcrypt
- Full CRUD operations for tasks
- Pagination, filtering, and searching
- TypeScript for type safety
- Prisma ORM for database management

## Setup

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables:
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

3. Set up the database:
```bash
npx prisma generate
npx prisma migrate dev
```

4. Run the server:
```bash
npm run dev
```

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

