# Express.js + PostgreSQL with Docker (CRUD API)

Practicing docker container bulild by creat Express.js + PostgreSQL with simple CRUD to test.

## 🛠 Tech Stack
- **Backend:** Node.js (Express.js)
- **Database:** PostgreSQL 15
- **Infrastucture:** Docker & Docker Compose
- **Development:** Nodemon (Hot Reload)

---

## Getting Started

### 1. Prerequisites
Ensure you have installed:
- Docker Desktop

### 2. Setup Environment
Create a `.env` file in the root directory and fill in the following information:

```env
DB_USER=myuser
DB_PASSWORD=mypassword
DB_NAME=mydatabase
DB_HOST=db
DB_PORT=5432
```

## 📡 API Endpoints (CRUD)

| Method | Endpoint | Description | Body (JSON) |
| :--- | :--- | :--- | :--- |
| **GET** | `/items` | get all data | - |
| **POST** | `/items` | create new data | `{"title": "...", "description": "..."}` |
| **PUT** | `/items/:id` | edit data from ID | `{"title": "...", "description": "..."}` |
| **DELETE** | `/items/:id` | delete data from ID | - |
