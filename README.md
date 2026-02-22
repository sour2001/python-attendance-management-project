# HRMS Lite — Lightweight Human Resource Management System

A modern, full-stack HRMS web application for employee management and attendance tracking. Built with **FastAPI** (Python) and **React** (TypeScript), featuring a sleek dark-mode UI with glassmorphism design.

![Tech Stack](https://img.shields.io/badge/FastAPI-009688?style=flat&logo=fastapi&logoColor=white) ![React](https://img.shields.io/badge/React-61DAFB?style=flat&logo=react&logoColor=black) ![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat&logo=typescript&logoColor=white) ![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=flat&logo=postgresql&logoColor=white) ![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=flat&logo=tailwindcss&logoColor=white)

## 🌐 Live URLs

| Service  | URL |
|----------|-----|
| Frontend | https://python-attendance-management-project-1.onrender.com |
| Backend  | https://python-attendance-management-project.onrender.com |
| API Docs | https://python-attendance-management-project.onrender.com/docs |

## ✨ Features

- **Employee Management** — Add, list, and delete employees with validation
- **Attendance Tracking** — Mark daily attendance as Present/Absent
- **Date Filtering** — Filter attendance records by date range
- **Attendance Summary** — View total present days per employee
- **Dashboard** — Overview stats: total employees, departments, recent hires
- **Modern UI** — Dark mode, glassmorphism, smooth animations, responsive design
- **API Documentation** — Auto-generated Swagger UI at `/docs`

## 🏗️ Tech Stack

### Backend
- **FastAPI** — High-performance Python web framework
- **SQLAlchemy** — ORM with declarative models
- **Alembic** — Database migrations
- **Pydantic** — Request/response validation with email support
- **PostgreSQL** — Production database
- **pytest** — Automated testing (SQLite in-memory for tests)

### Frontend
- **React 19** + **TypeScript** — UI framework
- **Vite** — Fast build tool
- **Tailwind CSS** — Utility-first styling
- **React Query** — Server state management with auto cache invalidation
- **React Hook Form** + **Zod** — Form validation
- **React Router** — Client-side routing
- **lucide-react** — Modern icon library
- **react-hot-toast** — Toast notifications

## 🚀 Running Locally

### Prerequisites
- Python 3.12+
- Node.js 18+
- PostgreSQL (or use Docker)

### 1. Clone the repository
```bash
git clone https://github.com/sour2001/python-attendance-management-project.git
cd python-attendance-management-project
```

### 2. Backend Setup
```bash
cd backend

# Create virtual environment
python -m venv venv
source venv/bin/activate   # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Copy environment file and configure
cp .env.example .env
# Edit .env with your DATABASE_URL

# Run migrations (if using Alembic)
alembic upgrade head

# Seed sample data
python -m app.seed

# Start the server
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

### 3. Frontend Setup
```bash
cd frontend

# Install dependencies
npm install

# Copy environment file
cp .env.example .env
# Ensure VITE_API_BASE_URL=http://localhost:8000

# Start dev server
npm run dev
```

Frontend runs at `http://localhost:5173`, Backend at `http://localhost:8000`.

### 4. Using Docker (Optional)
```bash
# From project root
docker-compose up -d

# Backend available at http://localhost:8000
# Frontend: run npm run dev separately
```

## 🔧 Environment Variables

### Backend (`backend/.env`)
| Variable | Description | Default |
|----------|------------|---------|
| `DATABASE_URL` | PostgreSQL connection string | `postgresql+psycopg2://postgres:postgres@localhost:5432/hrms_lite` |
| `BACKEND_PORT` | Server port | `8000` |
| `FRONTEND_URL` | Allowed CORS origin | `*` |

### Frontend (`frontend/.env`)
| Variable | Description | Default |
|----------|------------|---------|
| `VITE_API_BASE_URL` | Backend API URL | `http://localhost:8000` |

## 📡 API Endpoints

Base URL: `https://<backend>/api`

### Employees

| Method | Endpoint | Description | Status |
|--------|----------|-------------|--------|
| `POST` | `/api/employees` | Create employee | 201 / 400 / 409 |
| `GET` | `/api/employees` | List all employees | 200 |
| `DELETE` | `/api/employees/{employee_id}` | Delete employee | 204 / 404 |

### Attendance

| Method | Endpoint | Description | Status |
|--------|----------|-------------|--------|
| `POST` | `/api/attendance` | Mark attendance | 201 / 400 / 404 / 409 |
| `GET` | `/api/attendance/{employee_id}` | Get records (optional: `?from=&to=`) | 200 |
| `GET` | `/api/attendance-summary/{employee_id}` | Summary with present days | 200 |

### curl Examples

```bash
API_BASE="http://localhost:8000"

# Create employee
curl -X POST "$API_BASE/api/employees" \
  -H "Content-Type: application/json" \
  -d '{"employee_id":"E001","full_name":"Sourabh D","email":"sourabh@example.com","department":"Engineering"}'

# List employees
curl "$API_BASE/api/employees"

# Delete employee
curl -X DELETE "$API_BASE/api/employees/E001"

# Mark attendance
curl -X POST "$API_BASE/api/attendance" \
  -H "Content-Type: application/json" \
  -d '{"employee_id":"E001","attendance_date":"2026-02-21","status":"Present"}'

# Get attendance with date filter
curl "$API_BASE/api/attendance/E001?from=2026-02-01&to=2026-02-28"

# Get attendance summary
curl "$API_BASE/api/attendance-summary/E001"
```

### Response Format

**Success:**
```json
{
  "ok": true,
  "data": { ... }
}
```

**Error:**
```json
{
  "ok": false,
  "error": {
    "code": 400,
    "message": "Detailed error message"
  }
}
```

## 🧪 Running Tests

```bash
cd backend
python -m pytest tests/ -v
```

Tests use SQLite in-memory (no PostgreSQL required). Test coverage:
- ✅ Create employee (201)
- ✅ Duplicate employee ID (409)
- ✅ List employees (200)
- ✅ Delete employee (204)
- ✅ Delete non-existent employee (404)
- ✅ Mark attendance (201)
- ✅ Attendance for non-existent employee (404)
- ✅ Duplicate attendance (409)

## 🚢 Deployment

### Backend → Render
1. Create a new **Web Service** on Render
2. Connect your GitHub repo, set root directory to `backend`
3. Build command: `pip install -r requirements.txt`
4. Start command: `uvicorn app.main:app --host 0.0.0.0 --port $PORT`
5. Add environment variables: `DATABASE_URL`, `FRONTEND_URL`

### Database → Render PostgreSQL
1. Create a **PostgreSQL** instance on Render
2. Copy the **Internal Database URL** to `DATABASE_URL`

### Frontend → Vercel
1. Import your GitHub repo on Vercel
2. Set root directory to `frontend`
3. Add environment variable: `VITE_API_BASE_URL` = your Render backend URL
4. Build command: `npm run build` (auto-detected)
5. Output directory: `dist` (auto-detected)

## 📋 Assumptions & Limitations

- Single admin user — no authentication required
- No pagination (suitable for small-medium datasets)
- No edit/update employee functionality (keeping scope minimal)
- Attendance is binary: Present or Absent only
- Date filtering is server-side for accuracy

## 📁 Project Structure

```
hrms-lite/
├── backend/
│   ├── app/
│   │   ├── main.py           # FastAPI app entry point
│   │   ├── config.py         # Environment configuration
│   │   ├── database.py       # SQLAlchemy engine & session
│   │   ├── models.py         # ORM models
│   │   ├── schemas.py        # Pydantic schemas
│   │   ├── errors.py         # Error handling
│   │   ├── seed.py           # Sample data seeder
│   │   └── routers/
│   │       ├── employees.py  # Employee endpoints
│   │       └── attendance.py # Attendance endpoints
│   ├── tests/                # pytest test suite
│   ├── alembic/              # DB migrations
│   ├── requirements.txt
│   └── Dockerfile
├── frontend/
│   ├── src/
│   │   ├── api/              # Axios client
│   │   ├── components/       # Reusable UI components
│   │   ├── hooks/            # React Query hooks
│   │   ├── pages/            # Page components
│   │   └── types/            # TypeScript interfaces
│   ├── .env.example
│   └── package.json
├── docker-compose.yml
└── README.md
```
