# 🚀 StudyFlow | Smart Study Planner

### Plan Better. Learn Smarter. Track Your Progress.

A full-stack MERN application designed to help students organize study schedules, manage learning sessions, set reminder times, and monitor daily academic progress.

<p align="center">

[![Live Demo](https://img.shields.io/badge/🌐_LIVE_DEMO-StudyFlow-635BFF?style=for-the-badge)](https://study-flow-red-eta.vercel.app/)
[![GitHub](https://img.shields.io/badge/GITHUB-Source_Code-181717?style=for-the-badge&logo=github)](https://github.com/kukatireshmitha986-create/StudyFlow)

</p>

<p align="center">

![React](https://img.shields.io/badge/React-Frontend-61DAFB?style=flat-square&logo=react&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-Backend-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express.js-Framework-000000?style=flat-square&logo=express)
![MongoDB](https://img.shields.io/badge/MongoDB-Database-47A248?style=flat-square&logo=mongodb&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-Authentication-purple?style=flat-square)
![Vercel](https://img.shields.io/badge/Frontend-Vercel-black?style=flat-square&logo=vercel)
![Render](https://img.shields.io/badge/Backend-Render-46E3B7?style=flat-square&logo=render&logoColor=black)

</p>

---

## 📌 1. Project Overview

**StudyFlow** is a Smart Study Planner developed as part of the **She Builds – MERN Stack with AI-Assisted Development** project.

Students often struggle to organize their study schedules, remember planned learning activities, and measure their daily productivity.

StudyFlow solves this problem by providing a centralized platform where each student can securely manage personal study sessions and track learning progress.

The application allows users to:

- Register and log in securely.
- Create and manage study schedules.
- Set reminder times for individual sessions.
- Mark study sessions as Completed or Pending.
- Identify Due Now and Overdue sessions.
- Monitor daily study progress.

**Project Type:** Individual Full-Stack Web Application  
**Architecture:** MERN Stack  
**Development Approach:** AI-Assisted Development

## 🌐 2. Live Application

| Resource | Link |
|---|---|
| Live Frontend | [Open StudyFlow](https://study-flow-red-eta.vercel.app/) |
| Backend API | [StudyFlow Backend](https://studyflow-backend-qnxc.onrender.com/) |
| GitHub Repository | [View Source Code](https://github.com/kukatireshmitha986-create/StudyFlow) |
| Database | MongoDB Atlas |

> The backend is hosted on Render's free service and may take a short time to respond after inactivity.

---

## ✨ 3. Key Features

| Feature | Description |
|---|---|
| 🔐 User Authentication | Registration, login, and logout |
| 📝 Study Session Management | Add, view, edit, and delete sessions |
| 📚 Subject Organization | Organize subjects and learning topics |
| ⏰ Reminder Tracking | Set reminder times for study sessions |
| 🔔 Due Now Indicators | Highlight sessions whose reminder time has arrived |
| ⚠️ Overdue Indicators | Identify past pending study sessions |
| 📊 Daily Progress | Display completed sessions, total sessions, and completed minutes |
| ✅ Status Management | Change sessions between Pending and Completed |
| 🛡️ Protected Routes | Restrict dashboard and session APIs to authenticated users |
| 📱 Responsive Interface | Support different screen sizes |

### 📊 Daily Progress Tracking

StudyFlow provides a dashboard to help students understand their daily study activity.

- Today's scheduled sessions.
- Completed versus total sessions.
- Total minutes spent on completed sessions.
- Pending study activities.
- Due Now and Overdue indicators.

### ⏰ In-App Reminder System

Users can assign a reminder time to each study session.

StudyFlow displays reminder indicators inside the application:

- **Due Now:** The reminder time has arrived for a pending session.
- **Overdue:** A pending session's scheduled time has passed.

*Note: Reminders are displayed inside the application only. Email, SMS, and push notifications are not included, as specified in the project requirements.*

---

## 📸 4. Application Screenshots

### 🔐 User Registration and Login

<p align="center">
  <img src="screenshots/17-register.png" width="48%" alt="Registration Page"/>
  <img src="screenshots/16-login.png" width="48%" alt="Login Page"/>
</p>

### 📊 Dashboard and Daily Progress

<p align="center">
  <img src="screenshots/31-live-final-dashboard.png" width="90%" alt="StudyFlow Dashboard"/>
</p>

### 📝 Add Study Session

<p align="center">
  <img src="screenshots/26-live-add-session.png" width="90%" alt="Add Study Session"/>
</p>

### ✅ Completed Study Session

<p align="center">
  <img src="screenshots/28-live-completed-session.png" width="90%" alt="Completed Study Session"/>
</p>

### 📱 Responsive Mobile View

<p align="center">
  <img src="screenshots/22-mobile-view.png" width="55%" alt="Mobile View"/>
</p>

---

## 🛠️ 5. Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, Vite, JavaScript, CSS |
| Routing | React Router |
| React Concepts | Components, Props, useState, useEffect |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas |
| ODM | Mongoose |
| Authentication | JSON Web Token (JWT) |
| Password Security | bcryptjs |
| API Communication | Fetch API, async/await |
| API Testing | Postman |
| Version Control | Git, GitHub |
| Code Editor | Visual Studio Code |
| Frontend Hosting | Vercel |
| Backend Hosting | Render |
| AI Assistance | ChatGPT |

---

## 🏗️ 6. System Architecture

StudyFlow follows a client-server architecture in which the React frontend communicates with the Express backend through RESTful APIs.

```text
                  STUDYFLOW APPLICATION
                           |
                  REACT FRONTEND
                      (Vercel)
                           |
                       Fetch API
                           |
                    RESTful APIs
                           |
                 NODE.JS + EXPRESS
                      (Render)
                           |
                 AUTHENTICATION LAYER
                    JWT + bcryptjs
                           |
                       MONGOOSE
                           |
                    MONGODB ATLAS
```

### Application Workflow

1. A student registers or logs into the application.
2. The backend validates credentials and manages authentication.
3. JWT authentication protects dashboard and study-session APIs.
4. The frontend sends study-session requests using Fetch API.
5. Express controllers process requests and interact with MongoDB through Mongoose.
6. The dashboard displays the user's study sessions and daily progress.

## 📂 7. Project Structure

```text
StudyFlow/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── context/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   └── index.css
│   ├── vercel.json
│   └── package.json
│
├── server/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   └── sessionController.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── models/
│   │   ├── User.js
│   │   └── StudySession.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── sessionRoutes.js
│   ├── package.json
│   └── server.js
│
├── screenshots/
├── .gitignore
└── README.md
```

---

## 🗄️ 8. Database Design

StudyFlow uses MongoDB Atlas with two Mongoose models.

### User Schema

| Field | Type | Validation / Purpose |
|---|---|---|
| name | String | Required |
| email | String | Required, unique |
| password | String | Required, securely hashed |

### StudySession Schema

| Field | Type | Validation / Purpose |
|---|---|---|
| subject | String | Required |
| topic | String | Required |
| studyDate | Date | Required |
| duration | Number | Required, greater than 0 |
| reminderTime | String | Required, HH:mm format |
| status | String | Pending / Completed; defaults to Pending |
| user | ObjectId | Reference to associated User |

Each study session is associated with its owner. The backend ensures that authenticated users can access and manage only their own study sessions.

---

## 🔌 9. REST API Documentation

**Production API Base URL**

```text
https://studyflow-backend-qnxc.onrender.com
```

### Authentication Endpoints

| HTTP Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Log in an existing user |

### Study Session Endpoints

All study-session endpoints require JWT authentication.

| HTTP Method | Endpoint | Description |
|---|---|---|
| POST | `/api/sessions` | Create a study session |
| GET | `/api/sessions` | Retrieve the user's study sessions |
| GET | `/api/sessions/:id` | Retrieve a specific session |
| PUT | `/api/sessions/:id` | Update a study session |
| DELETE | `/api/sessions/:id` | Delete a study session |

### Authentication Header

```http
Authorization: Bearer <your_jwt_token>
```

### Example: Create Study Session

```json
{
  "subject": "Mathematics",
  "topic": "Calculus",
  "studyDate": "2026-12-17",
  "duration": 45,
  "reminderTime": "18:00"
}
```

The backend validates the submitted data and associates the session with the authenticated user.

---

## 🔒 10. Authentication and Security

Security is an important part of StudyFlow.

- Passwords are hashed using bcryptjs.
- JWT tokens are used for user authentication.
- Authentication middleware protects study-session endpoints.
- Each user can access only their own study sessions.
- Required fields are validated.
- Study duration must be greater than zero.
- Reminder time is validated.
- Session status is restricted to supported values.
- Invalid session identifiers are handled.
- Sensitive configuration values are stored in environment variables.

---

## 🧪 11. Testing and Verification

Postman and browser-based testing were used to verify application functionality.

| Testing Area | Test Cases |
|---|---|
| Registration | Successful registration |
| Login | Successful authentication |
| Password Security | Password hashing verification |
| JWT Authentication | Valid and invalid token handling |
| Protected Routes | Unauthorized access handling |
| Create Session | Successful session creation |
| Retrieve Sessions | Get all sessions and retrieve by ID |
| Update Session | Modify existing session details |
| Delete Session | Delete and verify removal |
| Input Validation | Missing topic, invalid duration, reminder, and status |
| Session Ownership | User-specific session access |
| Frontend | Forms, navigation, dashboard, and progress |
| Deployment | Live frontend and backend availability |

Postman screenshots and application testing evidence are available in the `screenshots/` directory.

---

## ⚙️ 12. Local Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB Atlas account or an accessible MongoDB instance
- Git
- Visual Studio Code

### Step 1: Clone the Repository

```bash
git clone https://github.com/kukatireshmitha986-create/StudyFlow.git
cd StudyFlow
```

### Step 2: Install Backend Dependencies

```bash
cd server
npm install
```

### Step 3: Configure Backend Environment Variables

Create a `.env` file inside the `server` directory.

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
PORT=5000
```

### Step 4: Start the Backend

```bash
npm start
```

Backend URL:

```text
http://localhost:5000
```

### Step 5: Install Frontend Dependencies

Open another terminal from the project root.

```bash
cd client
npm install
```

### Step 6: Configure Frontend Environment Variables

Create a `.env` file inside the `client` directory.

```env
VITE_API_URL=http://localhost:5000/api
```

### Step 7: Start the Frontend

```bash
npm run dev
```

Open the application:

```text
http://localhost:5173
```

Register an account and start organizing your study sessions.

---

## ☁️ 13. Deployment Configuration

StudyFlow uses cloud hosting for the frontend, backend, and database.

| Component | Platform |
|---|---|
| Frontend | Vercel |
| Backend | Render |
| Database | MongoDB Atlas |

### Render Environment Variables

Configure the following variables in the backend service:

- `MONGO_URI`
- `JWT_SECRET`
- `JWT_EXPIRES_IN`
- `CLIENT_URL`

Render supplies the `PORT` variable for the deployed service.

### Vercel Environment Variable

Configure:

```env
VITE_API_URL=https://studyflow-backend-qnxc.onrender.com/api
```

**Security Note:** Never commit real `.env` files, database credentials, or JWT secrets to GitHub.

---

## 🤖 14. AI-Assisted Development

AI-assisted development was used for coding guidance, debugging, integration, and documentation.

The following prompts represent key development tasks.

### Prompt 1 — Backend Development

**Prompt:**

> Build a Smart Study Planner backend using Node.js, Express.js, and MongoDB. Create User and StudySession schemas, registration and login APIs, CRUD operations, and input validation.

**Verification:** Reviewed the generated code, ran the backend, and tested registration, login, and CRUD endpoints using Postman.

### Prompt 2 — Authentication and Security

**Prompt:**

> Implement bcrypt password hashing, JWT authentication middleware, protected study-session routes, and user-specific data access in a MERN application.

**Verification:** Tested password hashing, valid and invalid JWT tokens, unauthorized requests, and user-specific session access.

### Prompt 3 — React Frontend

**Prompt:**

> Develop a React Smart Study Planner with registration, login, dashboard, add/edit session pages, React Router, form validation, and daily progress tracking.

**Verification:** Tested navigation, form submissions, session management, dashboard updates, and responsive layouts.

### Prompt 4 — Debugging and Integration

**Prompt:**

> Help debug React and Express integration issues involving Fetch API, JWT authorization, CORS, environment variables, and cloud deployment.

**Verification:** Reviewed configuration, corrected integration issues, and checked frontend-backend communication.

### Responsible AI Usage

AI-generated suggestions were reviewed and tested before integration. Necessary corrections were made to ensure that the application met the project requirements and worked correctly.

---

## 📚 15. Learning Outcomes

Through this project, I gained practical experience in:

- Building and deploying a full-stack MERN application.
- Designing MongoDB schemas using Mongoose.
- Creating RESTful APIs using Express.js.
- Implementing JWT authentication and authorization.
- Securing passwords using bcrypt.
- Developing React pages and reusable components.
- Using React hooks and React Router.
- Integrating frontend and backend using Fetch API.
- Validating forms and API requests.
- Testing endpoints using Postman.
- Managing environment variables securely.
- Deploying applications using Vercel and Render.
- Using AI tools responsibly for development and debugging.

## 🔮 16. Future Enhancements

Potential improvements include:

- Calendar-based study scheduling.
- Weekly and monthly productivity reports.
- Personalized study recommendations.
- Study streak tracking.
- Enhanced notification options.
- Advanced learning analytics.

---

## 👩‍💻 17. Developer

### K. Reshmitha

**B.Tech – Artificial Intelligence and Data Science**

Aspiring Data Analyst | AI & ML Enthusiast | Full-Stack Development Learner

- **GitHub:** [kukatireshmitha986-create](https://github.com/kukatireshmitha986-create)
- **LinkedIn:** [K. Reshmitha](https://linkedin.com/in/kukati-reshmitha-724686335)

---

<p align="center">

**⭐ If you find StudyFlow interesting, consider giving this repository a star!**

*Built with the MERN Stack and AI-assisted development.*

### StudyFlow — Plan Better. Learn Smarter. Track Your Progress.

</p>
