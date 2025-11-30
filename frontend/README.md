# Task Management Frontend

A modern, responsive task management web application built with Next.js, TypeScript, and Tailwind CSS.

## Features

- User authentication (Login/Register)
- JWT token management with automatic refresh
- Task CRUD operations
- Task filtering by status
- Task searching by title
- Pagination for task lists
- Responsive design (mobile and desktop)
- Toast notifications for user feedback

## Setup

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables:
```bash
cp .env.local.example .env.local
```

Edit `.env.local` and configure:
- `NEXT_PUBLIC_API_URL`: Backend API URL (default: http://localhost:3001)

3. Run the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Pages

- `/login` - User login page
- `/register` - User registration page
- `/dashboard` - Main task dashboard (protected)

## Components

- `TaskForm` - Form for creating/editing tasks
- `TaskList` - List of tasks with actions
- `TaskFilters` - Search and filter controls
- `ToastProvider` - Toast notification provider
