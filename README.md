# TaskFlow

A fullstack task management application built with Next.js 14, TypeScript, Prisma, and NextAuth.js.

## Features

- **Authentication** — Register/login with email & password (JWT sessions via NextAuth.js)
- **Task management** — Create, update status, and delete tasks
- **Kanban board** — Visual Todo / In Progress / Done columns
- **Priority levels** — Low / Medium / High with color indicators
- **Protected routes** — Server-side session checks

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js 14 (App Router), React 18, TypeScript |
| Styling | CSS-in-JS (inline styles) |
| Backend | Next.js API Routes |
| Auth | NextAuth.js v4 (Credentials provider) |
| Database | SQLite via Prisma ORM |
| Validation | Zod |
| Password hashing | bcryptjs |

## Getting Started

### 1. Install dependencies
```bash
npm install
```

### 2. Configure environment
```bash
cp .env.example .env
# Edit .env — generate a secret: openssl rand -base64 32
```

### 3. Set up the database
```bash
npm run db:push
```

### 4. Start the development server
```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

## Project Structure

```
src/
├── app/
│   ├── (auth)/login|register   # Auth pages
│   ├── dashboard/              # Protected kanban board
│   └── api/                    # REST API routes
├── components/                 # Reusable UI components
├── lib/                        # Auth config, Prisma client, Zod schemas
└── types/                      # TypeScript augmentations
```

## API Endpoints

| Method | Path | Description |
|---|---|---|
| POST | `/api/register` | Create new user |
| POST | `/api/auth/signin` | Sign in (NextAuth) |
| GET | `/api/tasks` | List user's tasks |
| POST | `/api/tasks` | Create task |
| PUT | `/api/tasks/:id` | Update task |
| DELETE | `/api/tasks/:id` | Delete task |
