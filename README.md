# Criminal Detention Portal

A full-stack web application for managing prison records, prisoner details, duty registers, interview requests, in-out movements, and release reports. Built for the Ministry of Home Affairs (Government of India).

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Backend | Spring Boot 3.2, Spring Security, Spring Data JPA |
| Database | MySQL 8.x |
| ORM | Hibernate |
| Auth | JWT (JSON Web Token) |
| Frontend | React 18 (Vite) |
| HTTP Client | Axios |
| Routing | React Router v6 |
| Build Tool | Maven |

---

## Modules

| Module | Description |
|--------|-------------|
| Auth | Login, JWT token, role-based access |
| Prisoner Register | Add/edit/view prisoner personal and crime details, surrendered articles |
| Release Diary | View prisoners releasing today, this week, or in a custom date range |
| Duty Register | Record which officer was where, when and why |
| Interview Requests | Track and manage visitor interview requests with approval workflow |
| In-Out Register | Record all prisoner movements including court hearings |
| Reports | Day-wise and month-wise release reports, active/released prisoner lists |

---

## Roles & Access

| Role | Access |
|------|--------|
| **ADMIN** | Full access — all modules + register new users |
| **POLICE** | Read-only — Reports and Dashboard only |
| **GOVERNMENT** | Read-only — Reports and Dashboard only |

---

## Project Structure

```
manish_fsad/
├── criminal-detention-portal/       # Spring Boot Backend
│   ├── pom.xml
│   └── src/main/java/com/detention/portal/
│       ├── config/                  # Security, CORS
│       ├── controller/              # REST controllers
│       ├── dto/                     # Request/Response DTOs
│       ├── entity/                  # JPA entities
│       ├── exception/               # Global exception handler
│       ├── repository/              # Spring Data JPA repos
│       ├── security/                # JWT filter, UserDetailsService
│       └── service/                 # Business logic
│
├── detention-portal-ui/             # React Frontend
│   ├── vite.config.js
│   └── src/
│       ├── api/axios.js             # Axios instance with JWT interceptor
│       ├── context/AuthContext.jsx  # Auth state (login/logout)
│       ├── components/              # Navbar, Sidebar, PrivateRoute, RoleRoute
│       ├── pages/                   # All page components by module
│       └── styles/global.css        # Global stylesheet
│
└── instruction.txt                  # Original project requirements
```

---

## Prerequisites

- Java 17+
- Maven 3.9+
- MySQL 8.x
- Node.js 18+ and npm

---

## Setup & Run

### 1. Database

```sql
CREATE DATABASE detention_portal;
```

Or the app will auto-create it if the MySQL user has the required privilege (the JDBC URL includes `createDatabaseIfNotExist=true`).

### 2. Backend

Update credentials in `criminal-detention-portal/src/main/resources/application.properties` if needed:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/detention_portal?createDatabaseIfNotExist=true
spring.datasource.username=root
spring.datasource.password=root
server.port=8080
```

Run the backend:

```bash
cd criminal-detention-portal
mvn spring-boot:run
```

Backend starts at `http://localhost:8080`

### 3. Frontend

```bash
cd detention-portal-ui
npm install
npm run dev
```

Frontend starts at `http://localhost:5173`

> The Vite dev server proxies all `/api` requests to `http://localhost:8080` automatically.

---

## Default Credentials

| Username | Password | Role |
|----------|----------|------|
| `admin` | `admin123` | ADMIN |
| `officer1` | `officer123` | POLICE |
| `govt1` | `govt123` | GOVERNMENT |

> To add more users, log in as `admin` and go to **User Management** in the sidebar.

---

## API Overview

| Module | Base Path |
|--------|-----------|
| Auth | `POST /api/auth/login`, `POST /api/auth/register` |
| Prisoners | `/api/prisoners` |
| Crime Details | `/api/prisoners/{id}/crime` |
| Surrendered Articles | `/api/prisoners/{id}/articles` |
| Release Diary | `/api/releases/today`, `/week`, `/range` |
| Duty Register | `/api/duty` |
| Interview Requests | `/api/interviews` |
| In-Out Register | `/api/inout` |
| Reports | `/api/reports/release/daily`, `/monthly`, `/prisoners/active`, `/released` |

All endpoints (except login) require `Authorization: Bearer <token>` header.

---

## Sample Login (curl)

```bash
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"admin123"}'
```

---

## Notes

- Hibernate `ddl-auto=update` — tables are auto-created on first run.
- JWT tokens expire after half hour.
- CORS is configured to allow requests from `http://localhost:5173`.
- The frontend uses the Vite proxy so no CORS issues during development.
