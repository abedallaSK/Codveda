# Nexus Crypto-Noir Authentication System

A premium, full-stack authentication system featuring **Refresh Token Rotation**, **Vue 3**, and the brand new **Tailwind CSS v4**.

## 🚀 Overview
This system provides a high-security authentication flow with a "Crypto-Noir" aesthetic. It handles short-lived access tokens and long-lived refresh tokens seamlessly in the background using Axios interceptors and Pinia state management.

### Key Features
- **Silent Refresh**: Automatically renews access tokens without user interruption.
- **Tailwind CSS v4**: Leveraging the latest CSS utility engine for a lightning-fast, modern UI.
- **Crypto-Noir Aesthetic**: Animated scanlines, holographic glassmorphism, and technical typography.
- **Secure Backend**: Password hashing via Bcrypt and multi-session tracking in MongoDB.

---

## 🛠️ Getting Started

### 1. Prerequisites
- **Node.js** (v18+)
- **MongoDB** (Local instance or Atlas connection string)

### 2. Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Configure your environment:
   - Open `.env` and ensure `MONGO_URI` is correct.
   - Example URI for local: `mongodb://127.0.0.1:27017/auth_crypto`
4. Start the server:
   ```bash
   npm start
   ```
   *The API will be available at `http://localhost:5000`.*

### 3. Frontend (Vue) Setup
1. Navigate to the frontend-vue directory:
   ```bash
   cd frontend-vue
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Launch the development server:
   ```bash
   npm run dev
   ```
4. Open the link displayed in the terminal (usually `http://localhost:5173`).

---

## 🏗️ Project Structure
- **/backend**: Express server with JWT logic and User models.
- **/frontend-vue**: Vue 3 application built with Vite and Tailwind v4.
- **/brain**: AI-generated development logs and task tracking.

## 🔐 Security Note
Refresh tokens are stored in the database and invalidated upon logout to prevent session hijacking. The frontend uses a secure Axios wrapper (`src/api/axios.js`) to handle all authentication overhead.
