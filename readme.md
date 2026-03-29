# Codveda

> 📁 Project Collection & Learning Path

```bash
git clone https://github.com/abedallaSK/Codveda.git
cd Codveda
```

---

## 📂 Project Structure

```
Codveda/
├── 1/                     # Level 1: Basics
│   ├── 2/
│   │   └── cv.html        # CV Webpage (HTML/CSS)
│   └── 3/
│       └── index.html     # JS Tools (Vanilla JS)
│
├── 2/                     # Level 2: Front-End
│   ├── 2/
│   │   └── index.html     # To-Do App (JS + LocalStorage)
│   └── 3/
│       ├── package.json   # React Tools (Vite + React)
│       └── src/
│
└── 3/                     # Level 3: Full-Stack
    ├── 1/                 # Food CRUD System
    │   ├── backend/       # Django + PostgreSQL
    │   │   ├── manage.py
    │   │   └── .env
    │   └── frontend/      # React Frontend
    │       ├── package.json
    │       └── .env
    │
    └── 2/                 # Auth System
        ├── backend/       # Node.js + Express + JWT
        │   ├── package.json
        │   └── .env
        └── frontend/      # React Frontend
            ├── package.json
            └── .env
```

---

## ⚙️ Requirements

### Global Dependencies
```bash
# Node.js (v16+)
node --version
npm --version

# Python (v3.8+)
python --version
pip --version

# PostgreSQL (v12+)
psql --version

# Git
git --version
```

### Optional Tools
```bash
# VS Code Extensions (recommended)
# - ESLint
# - Prettier
# - Python
# - PostgreSQL
```

---

## 🔐 Environment Variables (.env)

### 🍽️ Food CRUD - Backend (`3/1/backend/.env`)
```env
# Database
DATABASE_URL=postgresql://user:password@localhost:5432/food_db
DB_NAME=food_db
DB_USER=your_username
DB_PASSWORD=your_password
DB_HOST=localhost
DB_PORT=5432

# Django
SECRET_KEY=your-secret-key-here
DEBUG=True
ALLOWED_HOSTS=localhost,127.0.0.1

# API
CORS_ALLOWED_ORIGINS=http://localhost:5173
```

### 🍽️ Food CRUD - Frontend (`3/1/frontend/.env`)
```env
# API Base URL
VITE_API_BASE_URL=http://localhost:8000/api

# App Config
VITE_APP_NAME=Food CRUD
```

### 🔐 Auth System - Backend (`3/2/backend/.env`)
```env
# Server
PORT=5000
NODE_ENV=development

# JWT
JWT_SECRET=your-jwt-secret-key-here
JWT_EXPIRE=7d

# Database (if using MongoDB)
MONGODB_URI=mongodb://localhost:27017/auth_db

# Device Tracking
TRACK_DEVICES=true
```

### 🔐 Auth System - Frontend (`3/2/frontend/.env`)
```env
# API Base URL
VITE_API_BASE_URL=http://localhost:5000/api

# Auth Config
VITE_TOKEN_KEY=auth_token
```

### ⚛️ React Tools (`2/3/.env`)
```env
# Optional: API endpoints for tools
VITE_WEATHER_API_KEY=your_key_here
VITE_CURRENCY_API=https://api.exchangerate.host
```

> 💡 **Tip**: Copy `.env.example` if available, or create `.env` from the templates above. Never commit `.env` files to version control.

---

## 🚀 Setup & Run Instructions

### Level 1: Basics (No installation needed)
```bash
# Open directly in browser
# CV Webpage
open 1/2/cv.html

# JS Tools
open 1/3/index.html
```

### Level 2: Front-End

#### To-Do App
```bash
# Just open in browser
open 2/2/index.html
```

#### React Tools
```bash
cd 2/3
npm install
npm run dev
# Open: http://localhost:5173
```

### Level 3: Full-Stack

#### 🍽️ Food CRUD (Django + React)
```bash
# Backend
cd 3/1/backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
# Server: http://localhost:8000

# Frontend (new terminal)
cd 3/1/frontend
npm install
npm run dev
# App: http://localhost:5173
```

#### 🔐 Auth System (Node + React)
```bash
# Backend
cd 3/2/backend
npm install
npm start
# Server: http://localhost:5000

# Frontend (new terminal)
cd 3/2/frontend
npm install
npm run dev
# App: http://localhost:5173
```

---

## 📦 Package Management

### Python Dependencies (`3/1/backend/requirements.txt`)
```txt
Django>=4.2
djangorestframework>=3.14
django-cors-headers>=4.3
psycopg2-binary>=2.9
python-decouple>=3.8
gunicorn>=21.2
```

### Node Dependencies (examples)

**React Frontend (`package.json` dependencies)**
```json
{
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "axios": "^1.6.0",
    "react-router-dom": "^6.20.0"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^4.2.0",
    "vite": "^5.0.0"
  }
}
```

**Node Backend (`package.json` dependencies)**
```json
{
  "dependencies": {
    "express": "^4.18.2",
    "jsonwebtoken": "^9.0.2",
    "bcryptjs": "^2.4.3",
    "cors": "^2.8.5",
    "dotenv": "^16.3.1",
    "mongoose": "^8.0.0"
  }
}
```

---

## 🛠️ Configuration Tips

### Base Path Setup (for local file opening)
If opening HTML files directly:
1. Set your local project path in the config panel
2. Or use a local server:
```bash
# Python
python -m http.server 8000

# Node
npx serve .

# PHP
php -S localhost:8000
```

### Database Setup (PostgreSQL)
```sql
-- Create database
CREATE DATABASE food_db;
CREATE USER your_username WITH PASSWORD 'your_password';
GRANT ALL PRIVILEGES ON DATABASE food_db TO your_username;
```

### CORS Configuration
Ensure backend allows frontend origins:
```python
# Django settings.py
CORS_ALLOWED_ORIGINS = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
]
```

```javascript
// Node/Express
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}));
```

---

## 🧪 Testing

```bash
# Django Backend
cd 3/1/backend
python manage.py test

# Node Backend
cd 3/2/backend
npm test

# React Frontend
cd */frontend
npm test
```

---

## 🔄 Troubleshooting

| Issue | Solution |
|-------|----------|
| `ModuleNotFoundError` (Python) | Activate venv: `source venv/bin/activate` |
| `port already in use` | Change port in `.env` or kill process |
| `CORS error` | Verify `CORS_ALLOWED_ORIGINS` in backend |
| `Database connection failed` | Check `.env` credentials & PostgreSQL running |
| `npm install fails` | Clear cache: `npm cache clean --force` |

---

## 📝 Notes

- ✅ Each project is self-contained in its folder
- ✅ `.gitignore` should exclude: `node_modules/`, `__pycache__/`, `*.env`, `venv/`, `.DS_Store`
- ✅ Use environment variables for secrets — never hardcode
- ✅ Run backends before frontends for full-stack projects
- ✅ Check browser console & server logs for debugging

---

## 🗂️ Quick Reference

```bash
# Clone & navigate
git clone https://github.com/abedallaSK/Codveda.git
cd Codveda

# Install all (optional script)
find . -name "requirements.txt" -exec pip install -r {} \;
find . -name "package.json" -not -path "*/node_modules/*" -execdir npm install \;

# Run all (example - adjust ports)
# Terminal 1: Django backend
# Terminal 2: React frontend  
# Terminal 3: Node backend (if needed)
```

---

> ⚠️ **Security Reminder**:  
> - Replace all placeholder values in `.env` files  
> - Use strong, unique secrets for production  
> - Never push `.env` files to public repositories  
> - Rotate credentials regularly

---

*Last updated: 2026*  
*Structure follows progressive learning path: Basics → Front-End → Full-Stack*