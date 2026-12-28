# WorkSphere – Project Management System

WorkSphere is a full-stack project management application designed to help users manage projects, track tasks, and organize team members through a centralized dashboard.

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

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, Vite, CSS |
| Backend | Java, Spring Boot |
| Security | Spring Security, JWT |
| Database | MySQL |
| Build Tool | Maven |
| Version Control | Git, GitHub |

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
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── api.js
│   └── package.json
│
└── README.md
```

## Database Design – ER Diagram

```mermaid
erDiagram
    USER ||--o{ PROJECT : owns
    PROJECT ||--o{ TASK : contains
    USER o|--o{ TASK : assigned_to

    USER {
        BIGINT user_id PK
        VARCHAR name
        VARCHAR email
        VARCHAR password
        VARCHAR role
    }

    PROJECT {
        BIGINT project_id PK
        VARCHAR project_name
        VARCHAR description
        VARCHAR status
        BIGINT owner_id FK
    }

    TASK {
        BIGINT task_id PK
        VARCHAR title
        VARCHAR description
        VARCHAR status
        VARCHAR priority
        DATE due_date
        BIGINT project_id FK
        BIGINT assigned_to FK
    }

    TEAM_MEMBER {
        BIGINT member_id PK
        VARCHAR name
        VARCHAR email
        VARCHAR role
        VARCHAR department
    }
```

## Installation and Setup

### Prerequisites

- Java JDK
- Node.js and npm
- MySQL Server
- Git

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

Configure database credentials using environment variables:

- `DB_URL`
- `DB_USERNAME`
- `DB_PASSWORD`

The application uses Spring JPA to manage database tables.

### 3. Run Backend

Open terminal:

```bash
cd backend/backend
.\mvnw.cmd spring-boot:run
```

Backend runs at:

`http://localhost:8080`

### 4. Run Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at:

`http://localhost:5173`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register user |
| POST | `/api/auth/login` | User login |
| GET | `/api/projects` | Get projects |
| POST | `/api/projects` | Create project |
| GET | `/api/tasks` | Get tasks |
| POST | `/api/tasks` | Create task |
| PUT | `/api/tasks/{id}` | Update task |
| GET | `/api/team` | Get team members |
| POST | `/api/team` | Add team member |

Project and task APIs also support their implemented update/delete operations.

## Security

- Spring Security
- JWT token-based authentication
- Password hashing using BCrypt
- Protected REST API endpoints

## Future Enhancements

- Project and task editing interface
- Delete operations in the frontend
- Advanced reporting and analytics
- Role-based access control improvements
- Cloud deployment

## Author

Developed as a full-stack project management application.

## License

This project is available for educational and portfolio purposes.
