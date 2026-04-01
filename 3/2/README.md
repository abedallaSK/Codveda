# Nexus Full-Stack Authentication System

A premium, full-stack authentication system featuring **Refresh Token Rotation**, **React**, and **Tailwind CSS**.

## 🚀 Overview
This system provides a high-security authentication flow. It seamlessly handles short-lived access tokens and long-lived refresh tokens in the background, incorporates granular advanced device tracking, and integrates Google OAuth login functionality.

### Key Features
- **Device Management**: Advanced session tracking with IP address and exact client logic for targeted remote revocation.
- **Silent Refresh**: Automatically renews access tokens without user interruption via an Axios interceptor cascade.
- **Google OAuth**: Fast login bypass using secure native UI standards.
- **Tailwind UI**: Modern clean aesthetic for forms and data displays.
- **Secure Backend**: Password hashing via Bcrypt and scalable database configurations via Sequelize (PostgreSQL).

---

## 🛠️ Getting Started

### 1. Prerequisites
- **Node.js** (v16+)
- **PostgreSQL** (Local instance running)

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
   - Copy `.env.example` to `.env` using `cp .env.example .env`. 
   - Add your `GOOGLE_CLIENT_ID` inside for OAuth functionality and confirm Postgres connection vars.
4. Test the database (optional):
   ```bash
   node test-db.js
   ```
5. Start the server:
   ```bash
   npm run dev
   ```
   *The API will be available at `http://localhost:5000`.*

### 3. Frontend Setup
1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Environment Setup
   - Copy `.env.example` to `.env`. Ensure your `VITE_GOOGLE_CLIENT_ID` exists and mirrors the API token.
4. Launch the development server:
   ```bash
   npm run dev
   ```
5. Open the link displayed in the terminal (usually `http://localhost:5173`).

---

## 🏗️ Project Structure
- **/backend**: Express server with granular Device schema, OAuth endpoints, and robust JWT routing.
- **/frontend**: React application loaded with Framer Motion, customized generic hooks, Context wrappers, and specific components matching API structures.

## 🔐 Security Note
Refresh tokens are mapped specifically to standard browser sessions to prevent blanket vulnerabilities. The frontend uses a highly secure Axios implementation wrapper (`src/api/axios.js`) dynamically managing header allocations across token states.
