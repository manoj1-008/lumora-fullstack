# LUMORA REST API Documentation

Base URL: `http://localhost:5000/api/v1`

## Authentication Endpoints

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/health` | Public | Health check |
| `POST` | `/api/v1/auth/register` | Public | Register a new learner and return JWT |
| `POST` | `/api/v1/auth/login` | Public | Authenticate user and return JWT |
| `GET` | `/api/v1/auth/me` | Authenticated | Get current user profile |
| `PATCH` | `/api/v1/auth/profile` | Authenticated | Update name, bio, learning goal, skills |
| `PATCH` | `/api/v1/auth/password` | Authenticated | Update account password |

## Learning Module (Course) Endpoints

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/v1/courses` | Authenticated | List modules with `search`, `category`, `difficulty`, `status`, `sort`, `page`, `limit` |
| `GET` | `/api/v1/courses/stats` | Authenticated | Get learner dashboard KPIs |
| `POST` | `/api/v1/courses` | Authenticated | Create a learning module |
| `GET` | `/api/v1/courses/:id` | Authenticated | Get single module by ID |
| `PATCH` | `/api/v1/courses/:id` | Owner or Admin | Update module details/progress |
| `DELETE` | `/api/v1/courses/:id` | Owner or Admin | Delete module |

## Admin Endpoints (RBAC: `admin` only)

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/v1/admin/overview` | Admin | Platform user & course metrics |
| `GET` | `/api/v1/admin/users` | Admin | List all users with search & role filter |
| `PATCH` | `/api/v1/admin/users/:id` | Admin | Update user `role` or `isActive` status |
