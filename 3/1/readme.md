# Chef Master App

This is a full-stack recipe manager application.

## 🚀 Getting Started

### 1. Start Backend (Django)
Open **Terminal 1**:
```bash
cd 3\1\backend

# Create & activate virtual environment
python -m venv venv
venv\Scripts\activate # Windows
# source venv/bin/activate # Mac/Linux

# Install dependencies
pip install -r requirements.txt

# Environment Setup
# Copy the `.env.example` file to `.env` and fill in the details.
cp .env.example .env

# Run migrations & seed data
python manage.py migrate
python manage.py seed_test_data

# Start backend server
python manage.py runserver
```
→ **Backend**: http://127.0.0.1:8000

---

### 2. Start Frontend (React + Vite)
Open **Terminal 2**:
```bash
cd 3\1\frontend

# Install dependencies
npm install

# Environment Setup
# Copy the `.env.example` file to `.env` if not already present.
cp .env.example .env

# Start dev server
npm run dev
```
→ **Frontend**: http://localhost:5173

## Features Added
- Fully responsive Dashboard UI
- Fast and fluid Grid & List (Table) toggle functionality
- Language specific RTL/LTR switching
- Local Storage Favorites
- Built-in Dark Mode and Color accents

---
Built with ❤️ for Food Lovers
