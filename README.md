# 📚 Collaborative Study Planner

A full-stack web application that allows users to create study schedules, track their progress, and collaborate with peers through shared study groups.

---

## 🌟 Features

- **User Authentication** — Secure register/login system using JWT tokens
- **Study Schedule Management** — Create, update, complete, and delete study sessions
- **Study Groups** — Create groups, share group IDs, and collaborate with peers
- **Progress Tracking Dashboard** — Visual progress bars, study hours, and per-subject breakdowns
- **Responsive UI** — Clean dark-themed interface that works on all screen sizes

---

## 🛠️ Technologies Used

| Layer | Technology |
|-------|-----------|
| Frontend | React.js, Vite, React Router DOM |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JWT (JSON Web Tokens), bcrypt.js |
| Styling | CSS3 (custom dark theme) |
| HTTP Client | Axios |
| Notifications | React Hot Toast |
| Icons | React Icons |
| Version Control | Git, GitHub |

---

## 📁 Project Structure

```
study-planner/
├── backend/
│   ├── config/
│   │   └── db.js               # MongoDB connection
│   ├── middleware/
│   │   └── auth.js             # JWT authentication middleware
│   ├── models/
│   │   ├── User.js             # User schema
│   │   ├── Schedule.js         # Study schedule schema
│   │   └── StudyGroup.js       # Study group schema
│   ├── routes/
│   │   ├── auth.js             # Register & login routes
│   │   ├── schedules.js        # CRUD routes for schedules
│   │   └── groups.js           # Study group routes
│   ├── .env                    # Environment variables
│   ├── package.json
│   └── server.js               # Express server entry point
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.jsx
    │   │   ├── Dashboard.jsx
    │   │   ├── ScheduleForm.jsx
    │   │   ├── StudyGroups.jsx
    │   │   └── ProgressTracker.jsx
    │   ├── context/
    │   │   └── AuthContext.jsx  # Global auth state
    │   ├── pages/
    │   │   ├── Login.jsx
    │   │   ├── Register.jsx
    │   │   └── Home.jsx
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    ├── package.json
    └── vite.config.js
```

---

## ⚙️ Prerequisites

Make sure you have the following installed:

- [Node.js](https://nodejs.org/) (v16 or higher)
- [MongoDB](https://www.mongodb.com/try/download/community) (local) or a [MongoDB Atlas](https://cloud.mongodb.com) account
- [Git](https://git-scm.com/)

---

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/study-planner.git
cd study-planner
```

### 2. Setup Backend

```bash
cd backend
npm install
```

Create a `.env` file inside the `backend` folder:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/studyplanner
JWT_SECRET=your_super_secret_key_here
```

> 💡 To generate a strong JWT secret, run:
> ```bash
> node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
> ```

### 3. Setup Frontend

```bash
cd ../frontend
npm install
```

---

## ▶️ Running the Project

You need **3 terminals** running simultaneously:

**Terminal 1 — Start MongoDB:**
```bash
mongod --dbpath C:\data\db
```
> On Mac: `brew services start mongodb-community`
> On Linux: `sudo systemctl start mongod`

**Terminal 2 — Start Backend:**
```bash
cd backend
npm run dev
```
Expected output:
```
Server running on port 5000
MongoDB Connected: localhost
```

**Terminal 3 — Start Frontend:**
```bash
cd frontend
npm run dev
```

Then open your browser and go to:
```
http://localhost:5173
```

---

## 🔌 API Endpoints

### Auth Routes (`/api/auth`)

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/auth/register` | Register a new user | No |
| POST | `/api/auth/login` | Login existing user | No |

### Schedule Routes (`/api/schedules`)

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/api/schedules` | Get all user schedules | Yes |
| POST | `/api/schedules` | Create a new schedule | Yes |
| PUT | `/api/schedules/:id` | Update a schedule | Yes |
| DELETE | `/api/schedules/:id` | Delete a schedule | Yes |

### Group Routes (`/api/groups`)

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/api/groups` | Get all user's groups | Yes |
| POST | `/api/groups` | Create a study group | Yes |
| PUT | `/api/groups/join/:id` | Join a study group | Yes |