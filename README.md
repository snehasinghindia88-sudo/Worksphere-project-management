# WorkSphere – Enterprise Project & Task Management System

<p align="center">
  <b>A Centralized Platform for Project Planning, Task Management and Team Collaboration</b>
</p>

---

## 1. Project Overview

WorkSphere is a Full Stack Web-Based Enterprise Project and Task Management System developed as part of the ReadyNest Corp Winter Internship 2026-27.

The main purpose of WorkSphere is to provide organizations with a centralized platform to plan projects, manage teams, assign tasks, monitor progress and improve collaboration between employees and managers.

The system provides different functionalities according to three user roles: Admin, Manager and Employee.

WorkSphere aims to simplify project management by bringing project information, task assignments and progress tracking together in one application.

## 2. Problem Statement

In many organizations, project activities and employee tasks are managed through spreadsheets, emails and different communication platforms.

This creates several challenges:

- Difficulty tracking project progress.
- Lack of centralized task management.
- Confusion regarding employee responsibilities.
- Delays in task completion.
- Difficulty monitoring pending and completed work.
- Inefficient communication between team members.

WorkSphere aims to address these challenges by developing a centralized project management platform where teams can organize projects, assign responsibilities and monitor work progress.

## 3. Project Objectives

The main objectives of WorkSphere are:

1. To develop a centralized project management platform.
2. To provide role-based access for different users.
3. To simplify task creation and assignment.
4. To track tasks through a Kanban board.
5. To provide a dashboard with project statistics.
6. To improve communication and collaboration within teams.
7. To generate useful project progress reports.

## 4. User Roles and Responsibilities

### Admin

The Admin is responsible for managing the overall system.

Responsibilities:
- Manage user accounts.
- Create and manage user roles.
- Monitor organizational projects.
- Maintain overall system administration.

### Manager

The Manager is responsible for handling projects and team activities.

Responsibilities:
- Create and manage projects.
- Assign tasks to employees.
- Set task priorities and deadlines.
- Monitor task progress.
- Review project completion status.

### Employee

The Employee is responsible for completing assigned work.

Responsibilities:
- View assigned tasks.
- Check task descriptions and deadlines.
- Update task status.
- View project information.
- Track personal work progress.

## 5. Key Features

### 5.1 User Authentication
- User login system.
- Role-based access control.
- Secure authentication.

### 5.2 Dashboard
- Total projects.
- Total open tasks.
- Completed tasks.
- Project progress overview.

### 5.3 Project Management
- Create new projects.
- View project details.
- Update project information.
- Monitor project progress.

### 5.4 Task Management
- Create tasks.
- Assign tasks to employees.
- Set deadlines and priorities.
- Update task information.

### 5.5 Kanban Board

The Kanban board provides a visual representation of task progress through three columns:

- To Do – Tasks that are waiting to be started.
- In Progress – Tasks currently being worked on.
- Done – Tasks that have been completed.

### 5.6 Reports
- Project progress reports.
- Task completion overview.
- Pending task information.
- Team activity overview.

## 6. Technology Stack

| Category | Technology |
|---|---|
| Frontend | React.js, HTML, CSS, JavaScript |
| Backend | Java, Spring Boot |
| Database | MySQL |
| API Architecture | REST API |
| API Testing | Postman |
| Version Control | Git |
| Code Hosting | GitHub |
| Code Editor | Visual Studio Code |

## 7. Proposed System Architecture

WorkSphere follows a three-layer application architecture.

### Presentation Layer
The frontend is developed using React.js. It provides the user interface for login, dashboard, projects, tasks and reports.

### Application Layer
The backend is developed using Java and Spring Boot. It handles business logic, authentication, project operations and task management.

### Database Layer
MySQL is used to store user details, project information, task records and other application data.

**Application Flow:**

React Frontend → Spring Boot REST APIs → MySQL Database

## 8. Database Design – Planned Tables

The database will contain the following main tables:

| Table | Purpose |
|---|---|
| Users | Stores user details and roles |
| Projects | Stores project information |
| Tasks | Stores task details and status |
| Project_Members | Connects users with projects |

### Users
Stores information such as user ID, name, email, password and role.

### Projects
Stores project ID, project name, description, start date and project status.

### Tasks
Stores task ID, title, description, assigned employee, priority, deadline and task status.

### Project_Members
Maintains the relationship between projects and their team members.

*The final database schema and relationships will be implemented during development.*

## 9. Project Structure

```text
worksphere-project-management/
│
├── README.md
│
├── docs/
│   └── Project-Planning.md
│
├── frontend/
│   └── React application
│
└── backend/
    └── Spring Boot application
```

## 10. Development Roadmap

The project will be developed in the following stages:

- [ ] Project Planning and Documentation
- [ ] Development Environment and GitHub Setup
- [ ] UI Wireframes and Database Design
- [ ] Frontend Prototype
- [ ] First REST API
- [ ] Backend and Frontend Integration
- [ ] Testing and Bug Fixes
- [ ] Deployment

## 11. Future Scope

Future improvements may include:

- Email notifications for task assignments.
- File attachments for projects and tasks.
- Real-time team collaboration.
- Advanced project analytics.
- Task comments and activity history.
- Calendar-based task scheduling.

## 12. Installation and Execution

Installation instructions will be added after frontend and backend development.

The application will require:

- Node.js and npm for the React frontend.
- Java JDK and Maven for the Spring Boot backend.
- MySQL Server for database management.

Detailed setup and execution commands will be documented as the application develops.

## 13. Project Status

**Current Status:** Initial Planning and Documentation

This project is currently under development.

## 14. Internship Information

- Organization: ReadyNest Corp
- Internship: Winter Internship 2026-27
- Domain: Full Stack Development
- Project Name: WorkSphere
- Project Type: Enterprise Project and Task Management System

---

## Author

Developed as part of the ReadyNest Corp Full Stack Development Internship.

**WorkSphere – Learn. Build. Innovate.**
