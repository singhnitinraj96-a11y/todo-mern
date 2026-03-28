# 🚀 DoIt — MERN Stack Todo App Setup Guide

## 📁 Final Folder Structure

```
todo-mern/
├── server/                        ← Backend (Node + Express + MongoDB)
│   ├── middleware/
│   │   └── auth.js                ← JWT token checker
│   ├── models/
│   │   ├── User.js                ← User schema
│   │   └── Todo.js                ← Todo schema
│   ├── routes/
│   │   ├── auth.js                ← /api/auth/register & /login
│   │   └── todos.js               ← /api/todos CRUD
│   ├── .env                       ← Your secret config (you create this)
│   ├── .env.example               ← Template
│   ├── package.json
│   └── server.js                  ← Entry point
│
└── client/                        ← Frontend (React)
    ├── public/
    │   └── index.html
    └── src/
        ├── api/
        │   └── axios.js           ← Axios instance with auto auth
        ├── components/
        │   ├── AddTodoModal.jsx
        │   ├── AddTodoModal.css
        │   ├── TodoItem.jsx
        │   └── TodoItem.css
        ├── context/
        │   └── AuthContext.jsx    ← Global login state
        ├── pages/
        │   ├── Login.jsx
        │   ├── Register.jsx
        │   ├── Auth.css
        │   ├── Dashboard.jsx
        │   └── Dashboard.css
        ├── App.jsx
        ├── index.js
        ├── index.css
        └── package.json
```

---

## 🍃 STEP 1 — Set Up MongoDB Atlas (Free Cloud Database)

MongoDB Atlas is a free cloud database. Follow these steps:

### 1.1 Create an account
1. Go to **https://www.mongodb.com/cloud/atlas/register**
2. Sign up with Google or email — it's free

### 1.2 Create a free cluster
1. Click **"Build a Database"**
2. Choose **"M0 Free"** (the free tier)
3. Select any cloud provider (AWS is fine) and region closest to you
4. Click **"Create"**

### 1.3 Create a database user
1. On the left sidebar, click **"Database Access"**
2. Click **"Add New Database User"**
3. Choose **"Password"** authentication
4. Enter a username (e.g. `todoadmin`) and a strong password — **save these!**
5. Set privileges to **"Read and write to any database"**
6. Click **"Add User"**

### 1.4 Allow network access (whitelist your IP)
1. On the left sidebar, click **"Network Access"**
2. Click **"Add IP Address"**
3. Click **"Allow Access from Anywhere"** → `0.0.0.0/0`
   *(For production, use your specific IP — but this is fine for development)*
4. Click **"Confirm"**

### 1.5 Get your connection string
1. Go back to **"Database"** on the left sidebar
2. Click **"Connect"** on your cluster
3. Choose **"Connect your application"**
4. Copy the connection string. It looks like:
   ```
   mongodb+srv://todoadmin:<password>@cluster0.abcde.mongodb.net/?retryWrites=true&w=majority
   ```
5. Replace `<password>` with your actual password from step 1.3
6. Add your database name before the `?`:
   ```
   mongodb+srv://todoadmin:yourpassword@cluster0.abcde.mongodb.net/tododb?retryWrites=true&w=majority
   ```

---

## ⚙️ STEP 2 — Configure the Backend

### 2.1 Create your .env file
Inside the `server/` folder, create a file named **`.env`** (not `.env.example`):

```
MONGO_URI=mongodb+srv://todoadmin:yourpassword@cluster0.abcde.mongodb.net/tododb?retryWrites=true&w=majority
JWT_SECRET=mySuper$ecretKey2024PleaseChangeThis
PORT=5000
```

> ⚠️ **Important:** Use your actual MongoDB URI from Step 1.5. Make JWT_SECRET a long random string.

### 2.2 Install backend dependencies
Open a terminal and run:

```bash
cd todo-mern/server
npm install
```

### 2.3 Start the backend server
```bash
npm run dev
```

You should see:
```
✅ MongoDB Connected Successfully
🚀 Server running on port 5000
```

---

## ⚛️ STEP 3 — Set Up the Frontend

Open a **second terminal** (keep the backend running):

```bash
cd todo-mern/client
npm install
npm start
```

The React app will open at **http://localhost:3000** 🎉

---

## ✅ STEP 4 — Test Your App

1. Open **http://localhost:3000**
2. Click **"Sign up free"** and create an account
3. You'll be taken to your dashboard
4. Click **"Add Task"** to create your first todo
5. Try adding a due date, completing tasks, editing, and deleting them

---

## 🌐 How It All Works Together

```
Browser (React on :3000)
        ↕  HTTP requests via Axios
Express Server (:5000)
        ↕  JWT auth middleware protects routes
MongoDB Atlas (Cloud)
```

**Authentication Flow:**
1. User registers/logs in → server returns a JWT token
2. Token is saved to `localStorage`
3. Every API request to `/api/todos` includes `Authorization: Bearer <token>`
4. Server verifies the token and only returns that user's todos

---

## 🔧 API Endpoints Reference

| Method | Route | Description | Auth Required |
|--------|-------|-------------|--------------|
| POST | `/api/auth/register` | Create new account | ❌ |
| POST | `/api/auth/login` | Login | ❌ |
| GET | `/api/todos` | Get all your todos | ✅ |
| POST | `/api/todos` | Create a new todo | ✅ |
| PUT | `/api/todos/:id` | Update a todo | ✅ |
| DELETE | `/api/todos/:id` | Delete a todo | ✅ |

---

## 🐛 Common Issues & Fixes

### ❌ "MongoServerError: bad auth"
→ Your password in the `.env` MONGO_URI is wrong. Re-check Step 1.5.

### ❌ "Network Error" on frontend
→ Make sure your backend server is running on port 5000. Check the terminal.

### ❌ "CORS error" in browser console
→ Make sure you're running the React app on `http://localhost:3000` (not 3001).

### ❌ "Cannot find module '...'"
→ You forgot to run `npm install` in either the `server/` or `client/` folder.

### ❌ White screen on React app
→ Run `npm install` in the `client/` folder, then `npm start` again.

---

## 🚀 Running Both Servers (Quick Reference)

```bash
# Terminal 1 — Backend
cd todo-mern/server
npm run dev

# Terminal 2 — Frontend
cd todo-mern/client
npm start
```

That's it! Your full-stack MERN Todo app is live. 🎉
