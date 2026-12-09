# LUMORA — Full-Stack Intelligent Learning Platform

LUMORA is a full-stack learning management and roadmap workspace built with **React, TypeScript, Vite, Tailwind CSS, Node.js, Express.js, MongoDB, Mongoose, and JWT authentication**.

## Features

- **Responsive SaaS UI**: Landing page, authenticated learner dashboard, profile management, and admin governance console.
- **JWT Authentication & Security**: Registration, login, bcrypt password hashing (12 salt rounds), protected API routes, and Axios Bearer token interceptor.
- **Role-Based Access Control (RBAC)**: `user`, `instructor`, and `admin` roles enforced in both Express middleware and React route guards.
- **Full CRUD + Search & Filtering**: Create, update, delete, search, and filter learning modules by keyword, category, difficulty, and progress status.
- **Input Validation & Centralized Error Handling**: Zod schema validation, Mongoose error normalization, and clean JSON error responses.
- **Demo Seed Data**: One-command MongoDB seeder with Admin, Instructor, and Learner accounts plus 6 sample modules.

## Folder Structure

```text
lumora-fullstack/
├── client/                  # React + TypeScript + Vite + Tailwind CSS
│   ├── src/
│   │   ├── components/      # Navbar, ProtectedRoute
│   │   ├── context/         # AuthContext (JWT session state)
│   │   ├── pages/           # Landing, Login, Register, Dashboard, Profile, Admin
│   │   ├── services/        # Axios REST API client
│   │   └── types/           # TypeScript interfaces
│   └── .env.example
├── server/                  # Node.js + Express + MongoDB + Mongoose
│   ├── src/
│   │   ├── config/          # MongoDB connection
│   │   ├── controllers/     # Auth, Course, Admin business logic
│   │   ├── middleware/      # JWT auth, RBAC authorize, Zod validate, error handler
│   │   ├── models/          # Mongoose User & Course schemas
│   │   ├── routes/          # Express v1 REST routers
│   │   ├── scripts/         # Demo database seed script
│   │   └── validators/      # Zod request schemas
│   ├── tests/               # Vitest + Supertest API test suite
│   └── .env.example
├── docker-compose.yml       # Local MongoDB 7 container
├── API_DOCS.md              # Full REST API documentation
└── README.md
```

## Quick Start (Windows PowerShell)

### 1. Start MongoDB
Use either a local MongoDB service or Docker:
```powershell
docker compose up -d
```

### 2. Configure & Run Backend
```powershell
cd server
Copy-Item .env.example .env
npm install
npm run seed
npm run dev
```

### 3. Configure & Run Frontend (new terminal)
```powershell
cd client
Copy-Item .env.example .env
npm install
npm run dev
```

Open **http://localhost:5173** in your browser.

## Demo Login Credentials

| Role | Email | Password |
| :--- | :--- | :--- |
| Admin | `admin@lumora.dev` | `Password123!` |
| Instructor | `instructor@lumora.dev` | `Password123!` |
| Learner | `learner@lumora.dev` | `Password123!` |

## Running Tests & Production Build

```powershell
# Backend API tests
cd server
npm test

# Frontend TypeScript check & Vite build
cd ../client
npm run build
```

See [API_DOCS.md](./API_DOCS.md) for full endpoint specifications.
