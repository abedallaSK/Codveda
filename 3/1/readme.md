# ═══════════════════════════════════════

# Terminal 1: Start Backend (Django)

# ═══════════════════════════════════════

cd 3\1\backend

# Create virtual environment

python -m venv venv
venv\Scripts\activate # Windows

# source venv/bin/activate # Mac/Linux

# Install dependencies

pip install -r requirements.txt

# Create .env file (see section below)

# Run migrations

python manage.py migrate

# Start server

python manage.py runserver

# → Backend: http://127.0.0.1:8000

# ═══════════════════════════════════════

# Terminal 2: Start Frontend (React + Vite)

# ═══════════════════════════════════════

cd 3\1\frontend

# Install dependencies

npm install

# Create .env file (see section below)

# Start dev server

npm run dev

# → Frontend: http://localhost:5173
