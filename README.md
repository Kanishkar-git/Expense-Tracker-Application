<h1 align="center">💸 Expense Tracker Application 🚀</h1>

<p align="center">
A full-stack mobile expense tracker built with React Native, Expo, Express, and PostgreSQL.
</p>

---

## 📌 Project Overview

This is a **full-stack mobile Expense Tracker application** built while learning **React Native**, **Expo**, **Express**, and **PostgreSQL**.

The main goal of this project is to understand how a **real-world, production-ready application** works end-to-end — including authentication, backend APIs, database integration, and mobile app development.

---

## 🧑‍🍳 App Features Overview

- 🔐 **Authentication** with email verification using **Clerk**
- 📝 **Signup & Login** using a **6-digit email verification code**
- 🏠 **Home Screen** showing:
  - Current balance
  - Income & expense history
- ➕ **Create Screen** to add **Income** or **Expense**
- 🔄 **Pull-to-refresh** functionality
- 🗑️ **Delete transactions** with real-time balance updates
- 🚪 **Logout** functionality

---

## 🛠️ Tech Stack

**Frontend (Mobile App)**
- React Native
- Expo
- Clerk Authentication

**Backend**
- Node.js
- Express.js
- PostgreSQL (Neon)
- Redis (Rate Limiting)

---

## 📁 .env Setup

### ⚙️ Backend (`/backend`)

```bash
PORT=5001
NODE_ENV=development

CLERK_PUBLISHABLE_KEY=<your_clerk_publishable_key>
CLERK_SECRET_KEY=<your_clerk_secret_key>

DATABASE_URL=<your_neon_postgres_connection_url>

REDIS_URL=<your_redis_connection_url>
```

### ⚙️ Backend (`/backend`)

```bash
EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY=<your_clerk_key>
```

## ⚙️ Run the backend

```bash
cd backend
npm install
npm run dev

```

## 📱 Run the mobile

```bash
cd mobile
npm install
npx expo start
```