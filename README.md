# WorkSphere – Project Management System

WorkSphere is a full-stack project management application designed to help users manage projects, track tasks, and organize team members through a centralized dashboard.

## Live Demo

- **Frontend:** https://worksphere-project-management.vercel.app
- **Backend:** https://worksphere-project-management.onrender.com
- **GitHub Repository:** https://github.com/snehasinghindia88-sudo/Worksphere-project-management

## Features

- User Registration and Login
- JWT-based Authentication
- Interactive Dashboard
- Project Creation and Management
- Task Creation and Status Tracking
- Task Priority Management
- Team Member Management
- MySQL Database Integration
- RESTful API Architecture
- Project and Task CRUD Operations

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, Vite, CSS |
| Backend | Java, Spring Boot |
| Security | Spring Security, JWT |
| Database | MySQL (TiDB Cloud for deployment) |
| ORM | Spring Data JPA |
| Build Tool | Maven |
| Version Control | Git, GitHub |
| Deployment | Vercel, Render |

## Project Architecture

```text
WorkSphere/
├── backend/
│   └── backend/
│       ├── src/main/java/
│       │   └── com/worksphere/backend/
│       │       ├── config/
│       │       ├── controller/
│       │       ├── dto/
│       │       ├── entity/
│       │       ├── exception/
│       │       ├── filter/
│       │       ├── project/
│       │       ├── repository/
│       │       ├── service/
│       │       ├── task/
│       │       └── team/
│       └── pom.xml
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── api.js
│   └── package.json
└── README.md
```

## Database Design – ER Diagram

The following ER diagram represents the database entities and relationships implemented in the application.

```mermaid
erDiagram
    USER ||--o{ PROJECT : owns
    PROJECT ||--o{ TASK : contains
    USER o|--o{ TASK : assigned_to

    USER {
        Long userId PK
        String name
        String email
        String password
        String role
    }

    PROJECT {
        Long projectId PK
        String projectName
        String description
        String status
        Date startDate
        Date endDate
        Long owner_id FK
    }

    TASK {
        Long taskId PK
        String title
        String description
        String status
        String priority
        Date dueDate
        Long project_id FK
        Long assigned_to FK
    }

    TEAM_MEMBER {
        Long memberId PK
        String name
        String email
        String role
        String department
    }
```

**Database Relationships:**

- One User can own multiple Projects.
- One Project can contain multiple Tasks.
- One User can be assigned multiple Tasks.
- Task assignment to a User is optional.
- TeamMember is currently an independent entity.

## Installation and Setup

### Prerequisites

- Java JDK 21
- Node.js and npm
- MySQL Server
- Git
- Visual Studio Code (recommended)

### 1. Clone Repository

```bash
git clone https://github.com/snehasinghindia88-sudo/Worksphere-project-management.git
cd Worksphere-project-management
```

### 2. Database Setup

Create the MySQL database:

```sql
CREATE DATABASE worksphere_db;
```

Configure the database credentials using environment variables:

- `DB_URL`
- `DB_USERNAME`
- `DB_PASSWORD`

The application uses Spring Data JPA to interact with database tables.

### 3. Run Backend

Open a terminal and execute:

```bash
cd backend/backend
.\mvnw.cmd spring-boot:run
```

Backend runs at:

`http://localhost:8080`

### 4. Run Frontend

Open another terminal and execute:

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at:

`http://localhost:5173`

## API Endpoints

### Authentication APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Login and generate JWT token |

### User APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/users` | Create a user |
| GET | `/api/users` | Get all users |

### Project APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/projects` | Create a project |
| GET | `/api/projects` | Get all projects |
| GET | `/api/projects/{id}` | Get project by ID |
| PUT | `/api/projects/{id}` | Update a project |
| DELETE | `/api/projects/{id}` | Delete a project |

### Task APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/tasks` | Create a task |
| GET | `/api/tasks` | Get all tasks |
| GET | `/api/tasks/{id}` | Get task by ID |
| PUT | `/api/tasks/{id}` | Update a task |
| DELETE | `/api/tasks/{id}` | Delete a task |

### Team Member APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/team` | Add a team member |
| GET | `/api/team` | Get all team members |
| GET | `/api/team/{id}` | Get team member by ID |
| PUT | `/api/team/{id}` | Update a team member |
| DELETE | `/api/team/{id}` | Delete a team member |

### General API

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Backend welcome and health-check message |

## Security

- Spring Security for API security.
- JWT (JSON Web Token) based authentication.
- Password hashing using BCrypt.
- Protected REST API endpoints.
- Authentication required for protected resources.

## Deployment

- **Frontend:** Deployed using Vercel.
- **Backend:** Deployed using Render.
- **Database:** Hosted on TiDB Cloud.

## Future Enhancements

- Advanced reporting and analytics.
- Improved role-based access control.
- Enhanced project and task management.
- Additional team collaboration features.

## Author

Developed as a full-stack project management application.

## License

This project is available for educational and portfolio purposes.