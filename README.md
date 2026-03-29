# RBAC Task Manager

A full-stack **Role-Based Access Control (RBAC) Task Manager** built with **Django REST Framework** for the backend and **React + Vite** for the frontend.

This project provides:
- JWT-based authentication
- Role-based access control
- Task creation and management
- Protected API routes
- Clean separation between frontend and backend

It is a solid beginner-to-intermediate full-stack project that demonstrates practical backend concepts like authentication, authorization, API design, and frontend integration.

---

## Features

- User registration and login
- JWT authentication with access and refresh tokens
- Logout support
- Role-based access control
- Task CRUD functionality
- Protected frontend routes
- Interactive API documentation with Swagger / OpenAPI
- Django REST API backend
- React + Vite frontend

---

## Tech Stack

### Backend
- Python
- Django
- Django REST Framework
- Simple JWT
- SQLite / PostgreSQL (depending on configuration)

### Frontend
- React
- Vite
- JavaScript
- Axios
- React Router

---

## API Documentation

Interactive API documentation is available using Swagger UI.

After starting the Django backend server, you can access:

- Swagger UI: `http://127.0.0.1:8000/api/docs/`
- OpenAPI Schema: `http://127.0.0.1:8000/api/schema/`

These docs can be used to explore request/response formats and test authentication and task CRUD endpoints directly from the browser.

---

## Project Structure

```bash
RBAC-Task-Manager/
│
├── backend/
│   ├── accounts/        # Authentication, registration, login, logout
│   ├── tasks/           # Task management APIs
│   ├── config/          # Django settings, URLs, WSGI/ASGI
│   ├── manage.py
│   └── requirements.txt
│
├── frontend/
│   ├── public/
│   ├── src/             # React source code
│   ├── package.json
│   └── vite.config.js
│
├── .gitignore
└── README.md
```

---

## How It Works

This application follows a simple full-stack flow:

1. Users register or log in from the React frontend.
2. The Django backend validates credentials and returns JWT tokens.
3. The frontend stores the token and sends it with protected API requests.
4. Access to certain actions is controlled based on the user's role.
5. Authenticated users can manage tasks through the UI.

---

## Getting Started

## Prerequisites

Make sure you have installed:

- Python 3.11+
- Node.js 18+
- npm
- Git

Database:
- SQLite works for local development
- PostgreSQL can be configured for production or advanced setup

---

## Backend Setup

Open a terminal inside the `backend/` folder.

### 1. Create virtual environment
```bash
python -m venv venv
```

### 2. Activate virtual environment

**PowerShell**
```bash
.\venv\Scripts\Activate.ps1
```

**CMD**
```bash
.\venv\Scripts\activate.bat
```

### 3. Install dependencies
```bash
pip install -r requirements.txt
```

### 4. Apply migrations
```bash
python manage.py migrate
```

### 5. Run backend server
```bash
python manage.py runserver
```

Backend will run at:

```bash
http://127.0.0.1:8000/
```

---

## Frontend Setup

Open a terminal inside the `frontend/` folder.

### 1. Install dependencies
```bash
npm install
```

### 2. Start development server
```bash
npm run dev
```

Frontend will usually run at:

```bash
http://localhost:5173/
```

---

## Environment Variables

### Frontend

Create a `.env` file inside `frontend/`:

```env
VITE_API_BASE_URL=http://127.0.0.1:8000/api/v1
```

### Backend

You can keep configuration directly in Django settings for local development, or create a `.env` file for cleaner setup.

Typical backend environment variables may include:
- `SECRET_KEY`
- `DEBUG`
- `DATABASE_NAME`
- `DATABASE_USER`
- `DATABASE_PASSWORD`
- `DATABASE_HOST`
- `DATABASE_PORT`

---

## Authentication

This project uses **JWT (JSON Web Token)** authentication.

Typical flow:
- User logs in
- Backend returns `access` and `refresh` tokens
- Frontend sends the access token in protected requests
- Logout invalidates or blacklists the refresh token

Authorization header format:

```bash
Authorization: Bearer <access_token>
```

---

## Role-Based Access Control

The system supports role-based access logic so that different users can have different levels of permissions.

Examples:
- **Admin** can manage all tasks or users depending on backend rules
- **User** can access only permitted actions or their own data

This makes the project a good practical example of backend authorization design.

---

## Available Scripts

### Backend
```bash
python manage.py runserver
python manage.py migrate
python manage.py makemigrations
```

### Frontend
```bash
npm run dev
npm run build
npm run lint
```

---

## GitHub Setup

From the project root:

### 1. Initialize Git
```bash
git init
```

### 2. Add files
```bash
git add .
```

### 3. Commit
```bash
git commit -m "Initial project commit"
```

### 4. Add remote repository
```bash
git remote add origin https://github.com/<your-username>/<your-repo>.git
```

### 5. Push to GitHub
```bash
git branch -M main
git push -u origin main
```

---

## .gitignore Suggestions

Make sure these are ignored:

```gitignore
backend/venv/
frontend/node_modules/
frontend/dist/
**/__pycache__/
*.pyc
.env
```

---

## Why This Project Matters

This project is useful for learning and demonstrating:

- Full-stack development
- API integration
- Authentication and authorization
- Protected routes
- Clean project structure
- Real-world backend concepts

It is a strong practice project for students and beginners aiming for backend or full-stack internships.

---

## Future Improvements

Some good next upgrades for this project:

- Task filtering and search
- Task deadlines and priority levels
- User profile management
- Refresh token handling improvements
- Better UI styling
- Deployment with Docker / Render / Vercel
- PostgreSQL production setup
- Unit and integration tests

---

## License

This project is for learning and portfolio purposes.

---

## Author

**Shivani Sharma**

Built as a full-stack practice project using Django REST Framework and React + Vite.

