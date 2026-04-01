# 🍽️ Food Recipe App

A full-stack CRUD app for managing food recipes.  
**Backend**: Django + PostgreSQL | **Frontend**: React + Vite + TailwindCSS

---

## 📦 Setup — Backend

### 1. Create & activate a virtual environment

```bash
cd food_backend
python -m venv venv
# Windows:
venv\Scripts\activate
```

### 2. Install Python dependencies

```bash
pip install -r requirements.txt
```

### 3. Make sure PostgreSQL is running, then run migrations

```bash
python manage.py makemigrations
python manage.py migrate
```

### 4. (Optional) Create a Django admin user

```bash
python manage.py createsuperuser
```

### 5. Start the backend server

```bash
python manage.py runserver
```

API will be at: **http://127.0.0.1:8000/api/recipes/**

---

## ⚡ Setup — Frontend

### 1. Install Node dependencies (from project root `3/1/`)

```bash
npm install
```

### 2. Start the dev server

```bash
npm run dev
```

App will be at: **http://localhost:5173**

> The Vite proxy forwards `/api/*` to `http://127.0.0.1:8000` automatically.

---

## 🔑 API Endpoints

| Method | URL                             | Action                    |
| ------ | ------------------------------- | ------------------------- |
| GET    | `/api/recipes/`                 | List all recipes          |
| POST   | `/api/recipes/`                 | Create a recipe           |
| GET    | `/api/recipes/:id/`             | Get one recipe            |
| PUT    | `/api/recipes/:id/`             | Update a recipe           |
| DELETE | `/api/recipes/:id/`             | Delete a recipe           |
| GET    | `/api/recipes/?type=salad`      | Filter by type            |
| GET    | `/api/recipes/?search=chicken`  | Search by name/ingredient |
| GET    | `/api/recipes/?difficulty=easy` | Filter by difficulty      |
| GET    | `/api/recipes/types/`           | Get available types       |
| GET    | `/api/recipes/stats/`           | Get recipe count by type  |

---

## 🗂️ Project Structure

```
3/1/
├── food_backend/           # Django backend
│   ├── food_backend/
│   │   ├── settings.py     # PostgreSQL config, CORS
│   │   └── urls.py
│   ├── recipes/
│   │   ├── models.py       # Recipe model
│   │   ├── serializers.py  # DRF serializer
│   │   ├── views.py        # RecipeViewSet
│   │   └── urls.py
│   ├── manage.py
│   └── requirements.txt
│
├── src/
│   ├── api/api.js          # Axios service
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── FilterBar.jsx
│   │   ├── RecipeList.jsx
│   │   ├── RecipeCard.jsx
│   │   ├── RecipeForm.jsx  # Add/Edit modal
│   │   └── DeleteModal.jsx
│   ├── App.jsx             # State management
│   ├── main.jsx
│   └── index.css           # TailwindCSS v4 styles
│
├── index.html
├── vite.config.js          # Vite + @tailwindcss/vite
└── package.json
```
