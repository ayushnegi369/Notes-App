# Quick Setup Guide

Follow these steps to get the Task Management System up and running.

## Prerequisites

- Node.js (v18 or higher recommended)
- PostgreSQL database
- npm or yarn

## Step 1: Database Setup

1. Create a PostgreSQL database:
```sql
CREATE DATABASE taskmanagement;
```

2. Note your database connection string. It should look like:
```
postgresql://username:password@localhost:5432/taskmanagement?schema=public
```

## Step 2: Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create environment file:
```bash
cp .env.example .env
```

4. Edit `.env` and add your configuration:
```env
DATABASE_URL="postgresql://username:password@localhost:5432/taskmanagement?schema=public"
JWT_ACCESS_SECRET=your-super-secret-access-key-change-this-in-production
JWT_REFRESH_SECRET=your-super-secret-refresh-key-change-this-in-production
JWT_ACCESS_EXPIRES_IN=15m
JWT_REFRESH_EXPIRES_IN=7d
PORT=3001
FRONTEND_URL=http://localhost:3000
```

**Important**: Replace the JWT secrets with strong, random strings in production!

5. Generate Prisma client and run migrations:
```bash
npx prisma generate
npx prisma migrate dev --name init
```

6. Start the backend server:
```bash
npm run dev
```

The backend API will be running at `http://localhost:3001`

## Step 3: Frontend Setup

1. Open a new terminal and navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create environment file:
```bash
cp .env.local.example .env.local
```

4. Edit `.env.local` (the default should work if backend is on port 3001):
```env
NEXT_PUBLIC_API_URL=http://localhost:3001
```

5. Start the frontend development server:
```bash
npm run dev
```

The frontend will be running at `http://localhost:3000`

## Step 4: Test the Application

1. Open your browser and go to `http://localhost:3000`
2. You'll be redirected to the login page
3. Click "Register here" to create a new account
4. After registration, you'll be logged in and redirected to the dashboard
5. Start creating and managing your tasks!

## Troubleshooting

### Backend Issues

- **Database connection error**: Make sure PostgreSQL is running and the connection string in `.env` is correct
- **Port already in use**: Change the `PORT` in `.env` to a different port
- **Prisma errors**: Run `npx prisma generate` again

### Frontend Issues

- **API connection error**: Make sure the backend is running and `NEXT_PUBLIC_API_URL` in `.env.local` matches the backend URL
- **Build errors**: Try deleting `node_modules` and `.next` folder, then run `npm install` again

## Production Deployment

### Backend
1. Build the TypeScript code:
```bash
npm run build
```

2. Start the production server:
```bash
npm start
```

### Frontend
1. Build the Next.js application:
```bash
npm run build
```

2. Start the production server:
```bash
npm start
```

## API Testing

You can test the API endpoints using tools like Postman or curl:

### Register a user:
```bash
curl -X POST http://localhost:3001/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

### Login:
```bash
curl -X POST http://localhost:3001/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

### Get tasks (replace TOKEN with access token from login):
```bash
curl -X GET http://localhost:3001/tasks \
  -H "Authorization: Bearer TOKEN"
```

