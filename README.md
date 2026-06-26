# Project Management API

A **production-ready RESTful API** for managing projects and tasks, built with **Node.js**, **Express**, **TypeScript**, and **PostgreSQL**. This API provides secure authentication using **JWT**, role-based access control, and full CRUD operations with advanced filtering, pagination, and sorting capabilities.

The project follows **layered architecture** (Routes → Controllers → Services → Models) to ensure clean separation of concerns, maintainability, and scalability.

--

## ✨ Features

### 🔐 Authentication & Authorization
- ✅ **User Registration** - Create new accounts with hashed passwords (bcrypt)
- ✅ **User Login** - Receive JWT access token
- ✅ **JWT Protection** - All endpoints (except login/register) require valid token
- ✅ **Role-Based Access Control** - Admin and Member roles with different permissions
  - **Admin**: View, update, and delete any project
  - **Member**: View, update, and delete only their own projects/tasks

### 📁 Projects
- ✅ **Create Project** - Title, description, status (active/inactive/archived)
- ✅ **Get All Projects** - Paginated, filterable by status, sortable by any field
- ✅ **Get Single Project** - Retrieve project by ID
- ✅ **Update Project** - Modify project details
- ✅ **Delete Project** - Remove project (Admin: any, Member: own only)

### 📝 Tasks
- ✅ **Create Task** - Under a specific project with title, description, status, priority, due date
- ✅ **Get All Tasks** - Paginated, filterable by status and priority, sortable
- ✅ **Get Single Task** - Retrieve task by ID
- ✅ **Update Task** - Modify task details (including status: Pending/In Progress/Done)
- ✅ **Delete Task** - Remove task 

### 🛠️ Technical Features
- ✅ **Layered Architecture** - Routes → Controllers → Services → Models
- ✅ **Input Validation** - Using Zod schemas
- ✅ **Error Handling** - Custom ApiError with proper HTTP status codes
- ✅ **Password Encryption** - bcrypt for secure password storage
- ✅ **Database Migrations** - TypeORM migrations for schema management
- ✅ **Data Seeding** - Seed default users (Admin and Member)
- ✅ **Pagination** - Page and limit query parameters
- ✅ **Filtering** - Filter by status, priority, etc.
- ✅ **Sorting** - Sort by any field (ASC/DESC)
- ✅ **Unit Tests** - Jest + Supertest (100% passing)
- ✅ **Docker Support** - Dockerfile and docker-compose.yml
- ✅ **API Documentation** - Swagger
- ✅ **TypeScript** - Full type safety

---

## 🛠️ Tech Stack

| Category | Technology |
|----------|------------|
| **Runtime** | Node.js (v18+) |
| **Language** | TypeScript |
| **Framework** | Express.js (v5) |
| **Database** | PostgreSQL (v15) |
| **ORM** | TypeORM (v1.0) |
| **Authentication** | JWT (jsonwebtoken) |
| **Password Hashing** | bcrypt |
| **Validation** | Zod |
| **API Documentation** | Swagger (swagger-jsdoc, swagger-ui-express) |
| **Testing** | Jest + Supertest |
| **Containerization** | Docker + Docker Compose |
| **Environment** | dotenv |

---
## 🏗️ Architecture

The project follows **Clean Architecture** principles with clear separation of concerns:
┌─────────────────────────────────────────────────────────┐
│ Routes Layer │
│ (Define endpoints, apply middlewares, validation) │
└─────────────────────────────────────────────────────────┘
│
▼
┌─────────────────────────────────────────────────────────┐
│ Controllers Layer │
│ (Handle HTTP requests/responses, call services) │
└─────────────────────────────────────────────────────────┘
│
▼
┌─────────────────────────────────────────────────────────┐
│ Services Layer │
│ (Business logic, data manipulation, error handling) │
└─────────────────────────────────────────────────────────┘
│
▼
┌─────────────────────────────────────────────────────────┐
│ Models Layer │
│ (Database entities, relationships, TypeORM decorators)│
└─────────────────────────────────────────────────────────┘


---

## 📦 Setup & Installation

### 📋 Prerequisites

- **Node.js** (v18 or higher)
- **PostgreSQL** (v15 or higher)
- **npm** or **yarn**
- **Docker** (optional, for containerized setup)

---

### 🖥️ Local Setup

#### 1. Clone the Repository

```bash
git clone <repository-url>
cd project-management-api

2. Install Dependencies
bash
npm install

3. Configure Environment Variables
Copy the example environment file:

bash
cp .env.example .env
Then edit .env with your database credentials:

env
NODE_ENV=development
PORT=5000
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=your_password
DB_NAME=project_management
JWT_SECRET=your_super_secret_key
JWT_EXPIRES_IN=7d
4. Create Database
Open PostgreSQL and create the database:

sql
CREATE DATABASE project_management;
5. Run Migrations
bash
npm run migrate
6. (Optional) Seed Database
bash
npm run seed
7. Start Development Server
bash
npm run dev
The server will start at: http://localhost:5000

8. Build for Production
bash
npm run build
npm start
🐳 Docker Setup
1. Build and Start Containers
bash
docker compose up --build
2. Run Migrations (Inside Container)
bash
docker exec -it project_api npm run migrate
3. (Optional) Seed Database
bash
docker exec -it project_api npm run seed
4. Access the API
API: http://localhost:5000

Swagger Docs: http://localhost:5000/api-docs

Useful Docker Commands
bash
# View logs
docker logs project_api

# Stop containers
docker compose down

# Stop and remove volumes (data lost)
docker compose down -v

# Open shell inside container
docker exec -it project_api sh
🔐 Environment Variables
Variable	Description	Default	Required
NODE_ENV	Environment (development/production)	development	❌
PORT	Server port	5000	❌
DB_HOST	PostgreSQL host	localhost	❌
DB_PORT	PostgreSQL port	5432	❌
DB_USER	PostgreSQL username	postgres	❌
DB_PASSWORD	PostgreSQL password	postgres	✅
DB_NAME	Database name	project_management	❌
JWT_SECRET	JWT signing secret	default_secret	✅
JWT_EXPIRES_IN	JWT expiration time	7d	❌
📚 API Documentation
Interactive Swagger documentation is available at:

text
http://localhost:5000/api-docs
You can also import the Postman Collection from the repository.

🔗 API Endpoints
🔐 Authentication
Method	Endpoint	Description	Auth
POST	/auth/register	Register a new user	❌
POST	/auth/login	Login and get JWT token	❌
Example: Register
http
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "123456",
  "role": "member"  // Optional: admin or member (default: member)
}
Example: Login
http
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "123456"
}
Response:

json
{
  "success": true,
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "id": "uuid",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "member"
    }
  },
  "message": "Login successful"
}
📁 Projects
All project endpoints require Bearer JWT token

Method	Endpoint	Description	Query Params
POST	/projects	Create a new project	-
GET	/projects	Get all projects	page, limit, status, sortBy, order
GET	/projects/:id	Get a single project	-
PUT	/projects/:id	Update a project	-
DELETE	/projects/:id	Delete a project	-
Example: Create Project
http
POST /api/projects
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "My New Project",
  "description": "Project description",
  "status": "active"  // active, inactive, archived
}
Example: Get All Projects (with filtering, pagination, sorting)
http
GET /api/projects?status=active&page=1&limit=10&sortBy=title&order=ASC
Authorization: Bearer <token>
Response:

json
{
  "success": true,
  "data": {
    "projects": [...],
    "total": 25,
    "page": 1,
    "limit": 10
  },
  "message": "Projects fetched successfully"
}
📝 Tasks
All task endpoints require Bearer JWT token
Tasks are nested under projects: /projects/:projectId/tasks

Method	Endpoint	Description	Query Params
POST	/projects/:projectId/tasks	Create a new task	-
GET	/projects/:projectId/tasks	Get all tasks for a project	page, limit, status, priority, sortBy, order
GET	/projects/:projectId/tasks/:taskId	Get a single task	-
PUT	/projects/:projectId/tasks/:taskId	Update a task	-
DELETE	/projects/:projectId/tasks/:taskId	Delete a task	-
Example: Create Task
http
POST /api/projects/550e8400-e29b-41d4-a716-446655440000/tasks
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Implement API",
  "description": "Build RESTful API",
  "status": "pending",      // pending, in_progress, done
  "priority": "high",       // low, medium, high
  "dueDate": "2026-07-01T00:00:00.000Z"  // ISO 8601
}
Example: Get All Tasks (with filtering, pagination, sorting)
http
GET /api/projects/550e8400-e29b-41d4-a716-446655440000/tasks?status=pending&priority=high&page=1&limit=5&sortBy=dueDate&order=ASC
Authorization: Bearer <token>
🗄️ Database Schema
Users Table (users)
sql
- id: uuid (PK)
- name: varchar(100)
- email: varchar(100) (unique)
- password: text
- role: enum (admin, member)
- createdAt: timestamp
- updatedAt: timestamp
Projects Table (projects)
sql
- id: uuid (PK)
- title: varchar
- description: text (nullable)
- status: enum (active, inactive, archived)
- userId: uuid (FK → users.id)
- createdAt: timestamp
- updatedAt: timestamp
Tasks Table (tasks)
sql
- id: uuid (PK)
- title: varchar
- description: text (nullable)
- status: enum (pending, in_progress, done)
- priority: enum (low, medium, high)
- dueDate: date (nullable)
- projectId: uuid (FK → projects.id)
- createdAt: timestamp
- updatedAt: timestamp
🧪 Testing
Run Tests
bash
npm test
Test Coverage
bash
npm run test:coverage
Test Structure
tests/auth.test.ts - Authentication endpoints

tests/project.test.ts - Project CRUD operations

tests/task.test.ts - Task CRUD operations

All tests are passing ✅

🐳 Docker
Docker Compose Services
Service	Port	Description
postgres	5432	PostgreSQL database
api	5000	Node.js API server
Environment Variables in Docker
Docker Compose sets these environment variables automatically:

yaml
NODE_ENV: production
DB_HOST: postgres           # Service name, not localhost
DB_PORT: 5432
DB_USER: postgres
DB_PASSWORD: postgres
DB_NAME: project_management
JWT_SECRET: your_super_secret_key
JWT_EXPIRES_IN: 7d
📁 Project Structure
text
project-management-api/
│
├── src/
│   ├── config/
│   │   ├── database.ts          # TypeORM configuration
│   │   └── env.ts               # Environment variables
│   │
│   ├── modules/
│   │   ├── auth/
│   │   │   ├── auth.controller.ts
│   │   │   ├── auth.routes.ts
│   │   │   ├── auth.service.ts
│   │   │   ├── auth.types.ts
│   │   │   └── auth.validator.ts
│   │   ├── users/
│   │   │   └── user.model.ts
│   │   ├── projects/
│   │   │   ├── project.controller.ts
│   │   │   ├── project.model.ts
│   │   │   ├── project.routes.ts
│   │   │   ├── project.service.ts
│   │   │   ├── project.types.ts
│   │   │   └── project.validator.ts
│   │   └── tasks/
│   │       ├── task.controller.ts
│   │       ├── task.model.ts
│   │       ├── task.routes.ts
│   │       ├── task.service.ts
│   │       ├── task.types.ts
│   │       └── task.validator.ts
│   │
│   ├── middleware/
│   │   ├── auth.middleware.ts
│   │   ├── error.middleware.ts
│   │   └── validation.middleware.ts
│   │
│   ├── utils/
│   │   ├── ApiError.ts
│   │   ├── bcrypt.ts
│   │   ├── jwt.ts
│   │   ├── params.ts
│   │   └── response.ts
│   │
│   ├── docs/
│   │   └── swagger.ts
│   │
│   ├── routes/
│   │   └── index.ts
│   │
│   ├── app.ts
│   └── server.ts
│
├── migrations/
│   ├── 1730000000000-CreateUsersTable.ts
│   ├── 1730000000001-CreateProjectsTable.ts
│   └── 1730000000002-CreateTasksTable.ts
│
├── seeders/
│   └── userSeeder.ts
│
├── tests/
│   ├── setup.ts
│   ├── auth.test.ts
│   ├── project.test.ts
│   └── task.test.ts
│
├── docker-compose.yml
├── Dockerfile
├── .env.example
├── .gitignore
├── package.json
├── tsconfig.json
├── jest.config.js
├── nodemon.json
└── README.md
🎯 Bonus Features
This implementation includes all bonus points:

Feature	Status
Pagination	✅ Implemented
Sorting	✅ Dynamic sorting on list endpoints
Role-Based Access Control	✅ Admin/Member with different permissions
Unit Tests	✅ 100% passing with Jest
Docker Compose	✅ Production-ready setup
TypeScript	✅ Full type safety
🤝 Contributing
Fork the repository

Create a feature branch (git checkout -b feature/amazing-feature)

Commit your changes (git commit -m 'Add amazing feature')

Push to the branch (git push origin feature/amazing-feature)

Open a Pull Request

