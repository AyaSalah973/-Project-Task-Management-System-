# 🚀 Project Management API

A backend **Project & Task Management REST API** built with **Node.js, Express, TypeScript, PostgreSQL, and TypeORM**.

This API allows users to register, login, create projects, manage tasks, and securely access their data using JWT authentication.

---

# ✨ Features

## 🔐 Authentication

* User Registration
* User Login
* JWT Authentication
* Password hashing using bcrypt
* Protected routes
* Role Based Access Control

---

## 📁 Projects

* Create project
* Get authenticated user's projects
* Get project by ID
* Update project
* Delete project
* Filter projects by status
* Pagination support

Project Status:

```
active
inactive
archived
```

---

## ✅ Tasks

* Create task under project
* Get project tasks
* Get task by ID
* Update task
* Delete task
* Filter tasks by status
* Filter tasks by priority
* Pagination support

Task Status:

```
pending
in_progress
done
```

Task Priority:

```
low
medium
high
```

---

# 🛠 Tech Stack

| Technology | Usage                |
| ---------- | -------------------- |
| Node.js    | Runtime              |
| Express.js | API Framework        |
| TypeScript | Programming Language |
| PostgreSQL | Database             |
| TypeORM    | ORM                  |
| JWT        | Authentication       |
| bcrypt     | Password Hashing     |
| Zod        | Validation           |
| Jest       | Testing              |
| Docker     | Containerization     |
| Swagger    | API Documentation    |

---

# 📦 Installation

## Clone Repository

```bash
git clone https://github.com/AyaSalah973/Project-Task-Management-System.git

cd project-management-api
```

---

## Install Dependencies

```bash
npm install
```

---

# ⚙️ Environment Variables

Create `.env` file:

```env
NODE_ENV=development

PORT=5000

DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=password
DB_NAME=project_management

JWT_SECRET=your_secret_key
JWT_EXPIRES_IN=7d
```

---

# 🗄 Database Setup

Create PostgreSQL database:

```bash
createdb project_management
```

Run migrations:

```bash
npm run migrate
```

Optional seed:

```bash
npm run seed
```

---

# ▶️ Run Project

Development:

```bash
npm run dev
```

Build:

```bash
npm run build
```

Production:

```bash
npm start
```

API:

```
http://localhost:5000
```

---

# 📚 Swagger Documentation

Swagger UI:

```
http://localhost:5000/api-docs
```

Available endpoints:

```
/auth
/projects
/projects/{projectId}/tasks
```

---

# 🐳 Run With Docker

Build containers:

```bash
docker compose up --build
```

API:

```
http://localhost:5000
```

Database:

```
PostgreSQL container
Port: 5432
```

Stop:

```bash
docker compose down
```

Remove database volume:

```bash
docker compose down -v
```

---

# 🧪 Testing

Run tests:

```bash
npm test
```

Coverage:

```bash
npm run test:coverage
```

Tests:

| File            | Description    |
| --------------- | -------------- |
| auth.test.ts    | Register/Login |
| project.test.ts | Project CRUD   |
| task.test.ts    | Task CRUD      |

---

# 🔑 Authentication

Protected routes require JWT:

```
Authorization: Bearer <token>
```

---

## Register

```
POST /auth/register
```

Example:

```json
{
"name":"Aya",
"email":"aya@test.com",
"password":"Password@123"
}
```

---

## Login

```
POST /auth/login
```

Response:

```json
{
"success":true,
"data":{
  "token":"JWT_TOKEN"
}
}
```

---

# 📌 API Endpoints

## Authentication

| Method | Endpoint       | Description   |
| ------ | -------------- | ------------- |
| POST   | /auth/register | Register user |
| POST   | /auth/login    | Login user    |

---

# Projects

| Method | Endpoint      | Description    |
| ------ | ------------- | -------------- |
| POST   | /projects     | Create project |
| GET    | /projects     | Get projects   |
| GET    | /projects/:id | Get project    |
| PUT    | /projects/:id | Update project |
| DELETE | /projects/:id | Delete project |

---

## Projects Query Parameters

| Parameter | Type   | Description                |
| --------- | ------ | -------------------------- |
| status    | string | active, inactive, archived |
| page      | number | Page number                |
| limit     | number | Items per page             |

Example:

```
GET /projects?page=1&limit=10&status=active
```

---

# Tasks

| Method | Endpoint                           | Description |
| ------ | ---------------------------------- | ----------- |
| POST   | /projects/:projectId/tasks         | Create task |
| GET    | /projects/:projectId/tasks         | Get tasks   |
| GET    | /projects/:projectId/tasks/:taskId | Get task    |
| PUT    | /projects/:projectId/tasks/:taskId | Update task |
| DELETE | /projects/:projectId/tasks/:taskId | Delete task |

---

## Tasks Query Parameters

| Parameter | Type   | Description                |
| --------- | ------ | -------------------------- |
| status    | string | pending, in_progress, done |
| priority  | string | low, medium, high          |
| page      | number | Page number                |
| limit     | number | Items per page             |

Example:

```
GET /projects/id/tasks?status=pending&priority=high
```

---

# 👥 Roles & Permissions

| Role   | Permissions                   |
| ------ | ----------------------------- |
| Admin  | Access all projects and tasks |
| Member | Access own projects and tasks |

Default role:

```
member
```

---

# ❌ Error Response

All errors follow:

```json
{
 "success":false,
 "message":"Error message"
}
```

---

# HTTP Status Codes

| Code | Description      |
| ---- | ---------------- |
| 200  | Success          |
| 201  | Created          |
| 400  | Validation Error |
| 401  | Unauthorized     |
| 403  | Forbidden        |
| 404  | Not Found        |
| 409  | Conflict         |
| 500  | Server Error     |

---

# 📂 Project Structure

```
project-management-api/

src/
│
├── config/
│   ├── database.ts
│   └── env.ts
│
├── modules/
│
│   ├── auth/
│   │   ├── controller
│   │   ├── service
│   │   ├── routes
│   │   └── validator
│
│   ├── users/
│   │   └── user.model.ts
│
│   ├── projects/
│   │   ├── project.controller.ts
│   │   ├── project.service.ts
│   │   ├── project.model.ts
│   │   └── routes.ts
│
│   └── tasks/
│       ├── task.controller.ts
│       ├── task.service.ts
│       ├── task.model.ts
│       └── routes.ts
│
├── middleware/
│   ├── auth.middleware.ts
│   ├── error.middleware.ts
│   └── validation.middleware.ts
│
├── utils/
│   ├── jwt.ts
│   ├── bcrypt.ts
│   └── response.ts
│
├── migrations/
├── seeders/
├── tests/

Dockerfile
docker-compose.yml
package.json
README.md
```

---

# 🧱 Architecture

Layered Architecture:

```
Routes
   ↓
Controllers
   ↓
Services
   ↓
Models
   ↓
Database
```

---

# 🗃 Database

Database schema is managed using TypeORM migrations.

`synchronize` is disabled to prevent automatic schema changes.

Migrations:

```bash
npm run migrate
```

Generate migration:

```bash
npm run migration:generate
```

