# 🚀 StudyFlow – Smart Study Planner

### Plan Better. Learn Smarter. Track Your Progress.

<p align="center">
  <img src="https://img.shields.io/badge/Project-Smart%20Study%20Planner-6366F1?style=for-the-badge" />
  <img src="https://img.shields.io/badge/Stack-MERN-10B981?style=for-the-badge" />
  <img src="https://img.shields.io/badge/Status-Deployed-success?style=for-the-badge" />
</p>

<p align="center">
  A full-stack study management platform that helps students organize learning sessions, manage study schedules, and track daily academic progress.
</p>

<p align="center">
  <a href="https://study-flow-red-eta.vercel.app/"><strong>🌐 Live Demo</strong></a> •
  <a href="https://github.com/kukatireshmitha986-create/StudyFlow"><strong>💻 GitHub Repository</strong></a> •
  <a href="https://studyflow-backend-qnxc.onrender.com/"><strong>⚙️ Backend API</strong></a>
</p>

---

## ✨ About the Project

**StudyFlow** is a Smart Study Planner developed using the **MERN Stack (MongoDB, Express.js, React.js, and Node.js)** as part of the She Builds – MERN Stack with AI-Assisted Development project.

Students often struggle to maintain consistent study schedules, organize learning activities, remember planned sessions, and measure their productivity.

StudyFlow addresses these challenges through a centralized and user-friendly platform.

With StudyFlow, users can create personalized study schedules, manage their learning sessions, track completion status, and monitor daily progress through an interactive dashboard.

## 🎯 Project Highlights

| Feature | Description |
|---|---|
| 🔐 Authentication | Secure registration and login using JWT |
| 📚 Study Management | Create, view, update, and delete study sessions |
| ⏰ Reminder Tracking | Set reminder times and view Due Now / Overdue indicators |
| 📊 Progress Dashboard | Monitor completed sessions and study duration |
| ✅ Session Status | Track Pending and Completed activities |
| 📱 Responsive UI | Access the application across different screen sizes |
| ☁️ Cloud Deployment | Frontend on Vercel, backend on Render |

## 🖥️ Live Application

<kbd>Frontend</kbd>

**[Open StudyFlow Application →](https://study-flow-red-eta.vercel.app/)**

<kbd>Backend</kbd>

**[Check Backend API →](https://studyflow-backend-qnxc.onrender.com/)**

<kbd>Source Code</kbd>

**[Explore GitHub Repository →](https://github.com/kukatireshmitha986-create/StudyFlow)**

---

## 📸 Application Preview

### 1. User Registration and Login

<table>
<tr>
<td width="50%">
<strong>Registration</strong><br/>
<img src="screenshots/17-register.png" width="100%" alt="StudyFlow Registration"/>
</td>
<td width="50%">
<strong>Login</strong><br/>
<img src="screenshots/16-login.png" width="100%" alt="StudyFlow Login"/>
</td>
</tr>
</table>

### 2. Interactive Dashboard

<img src="screenshots/31-live-final-dashboard.png" width="100%" alt="StudyFlow Dashboard"/>

The dashboard provides an overview of study activities, session completion, and daily progress.

### 3. Create Study Sessions

<img src="screenshots/26-live-add-session.png" width="100%" alt="Create Study Session"/>

### 4. Track Completed Sessions

<img src="screenshots/28-live-completed-session.png" width="100%" alt="Completed Study Session"/>

### 5. Responsive Mobile Interface

<img src="screenshots/22-mobile-view.png" width="70%" alt="StudyFlow Mobile View"/>

---

## 🛠️ Technology Stack

<table>
<tr>
<td width="50%" valign="top">

### 🎨 Frontend
- React.js
- Vite
- React Router
- CSS
- Fetch API
- JavaScript

</td>
<td width="50%" valign="top">

### ⚙️ Backend
- Node.js
- Express.js
- RESTful APIs
- JWT Authentication
- bcryptjs
- Mongoose

</td>
</tr>
<tr>
<td width="50%" valign="top">

### 🗄️ Database
- MongoDB
- MongoDB Atlas

</td>
<td width="50%" valign="top">

### 🚀 Tools & Deployment
- Git & GitHub
- Postman
- Visual Studio Code
- Vercel
- Render

</td>
</tr>
</table>

---

## 🏗️ System Architecture

StudyFlow follows a client-server architecture with a React frontend, Express backend, and MongoDB database.

```text
                  STUDYFLOW APPLICATION
                           |
                  React Frontend
                      (Vercel)
                           |
                      Fetch API
                           |
                    RESTful APIs
                           |
                  Node.js + Express
                      (Render)
                           |
                 Authentication Layer
                    JWT + bcryptjs
                           |
                       Mongoose
                           |
                    MongoDB Atlas
```

### Application Workflow

1. Users register or log in through the React interface.
2. The backend authenticates users and generates JWT tokens.
3. Authenticated users access their protected dashboard.
4. Study-session operations are processed through REST APIs.
5. MongoDB stores user and study-session information.
6. The dashboard displays updated study activities and progress.

---

## 📂 Project Structure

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

## 🔑 Core Functionalities

### 1. User Authentication
- User registration and login.
- Secure password hashing with bcryptjs.
- JWT-based authentication.
- Protected backend routes.
- User-specific data access.
- Logout functionality.

### 2. Study Session Management

Users can manage their personal learning activities with:

- Subject name.
- Topic details.
- Study date.
- Duration in minutes.
- Reminder time.
- Completion status.

### 3. Daily Progress Tracking

The dashboard provides:

- Today's study sessions.
- Total and completed session counts.
- Completed study duration.
- Pending study activities.
- Due Now and Overdue indicators.

### 4. Reminder Management

Users can assign reminder times to study sessions and view in-app Due Now and Overdue indicators to stay aware of scheduled learning activities.

---

## 🗄️ Database Design

StudyFlow uses MongoDB Atlas with two primary collections.

### User Collection

| Field | Purpose |
|---|---|
| name | User's name |
| email | Unique user email |
| password | Hashed password |

### StudySession Collection

| Field | Purpose |
|---|---|
| subject | Study subject |
| topic | Learning topic |
| studyDate | Scheduled study date |
| duration | Duration in minutes |
| reminderTime | Scheduled reminder time |
| status | Pending / Completed |
| user | Associated user reference |

Each study session is associated with its owner to support user-specific data management.

---

## 🔌 REST API Documentation

**Production API Base URL**

```text
https://studyflow-backend-qnxc.onrender.com
```

### Authentication APIs

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/auth/register` | Register a user |
| POST | `/api/auth/login` | Authenticate a user |

### Study Session APIs

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/sessions` | Create a session |
| GET | `/api/sessions` | Get all personal sessions |
| GET | `/api/sessions/:id` | Get a session by ID |
| PUT | `/api/sessions/:id` | Update a session |
| DELETE | `/api/sessions/:id` | Delete a session |

**Authorization Header**

Protected session APIs require a valid JWT token.

```http
Authorization: Bearer <your_jwt_token>
```

**Example: Create a Study Session**

```json
{
  "subject": "Mathematics",
  "topic": "Calculus",
  "studyDate": "2026-12-17",
  "duration": 45,
  "reminderTime": "18:00"
}
```

---

## 🔒 Security & Validation

Security and data integrity are implemented through:

- bcryptjs password hashing.
- JWT authentication.
- Protected API routes.
- User-specific session authorization.
- Required-field validation.
- Positive study-duration validation.
- Reminder-time validation.
- Supported session-status validation.
- Invalid session ID handling.
- Environment-based configuration for sensitive values.

---

## 🧪 Testing & Quality Assurance

The application was tested using **Postman** and browser-based verification.

| Testing Area | Verification |
|---|---|
| Registration | Successful user registration |
| Login | Successful authentication |
| Password Security | Hashed password storage |
| JWT Security | Valid and invalid token handling |
| Authorization | Protected endpoint verification |
| Create Session | Successful session creation |
| Read Session | Retrieve all sessions and individual sessions |
| Update Session | Modify existing session |
| Delete Session | Delete and verify removal |
| Validation | Missing and invalid input handling |
| Frontend | Navigation, forms, dashboard and progress |
| Deployment | Live frontend and backend availability |

Additional Postman screenshots are available in the `screenshots/` folder.

---

## ⚙️ Installation & Local Setup

### Prerequisites

- Node.js and npm
- MongoDB Atlas account or MongoDB instance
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

### Step 3: Configure Backend Environment

Create a `.env` file inside the `server` folder.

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

Open another terminal:

```bash
cd client
npm install
```

### Step 6: Configure Frontend Environment

Create a `.env` file inside the `client` folder.

```env
VITE_API_URL=http://localhost:5000/api
```

### Step 7: Start the Frontend

```bash
npm run dev
```

Open:

```text
http://localhost:5173
```

---

## ☁️ Deployment

StudyFlow is deployed using cloud hosting services.

| Service | Platform | Purpose |
|---|---|---|
| Frontend | Vercel | React application hosting |
| Backend | Render | Node.js API hosting |
| Database | MongoDB Atlas | Cloud database |

### Production Environment Configuration

**Render Backend**

Configure:

- `MONGO_URI`
- `JWT_SECRET`
- `JWT_EXPIRES_IN`
- `CLIENT_URL`

**Vercel Frontend**

Configure:

```env
VITE_API_URL=https://studyflow-backend-qnxc.onrender.com/api
```

Never commit real environment variables, database credentials, or authentication secrets to GitHub.

---

## 🤖 AI-Assisted Development

AI tools were used as development assistants throughout the project, following the She Builds AI-assisted development requirement.

### Prompt 1 – Backend API Development

**Prompt:**

> Build a Smart Study Planner backend using Node.js, Express.js, and MongoDB with user authentication, study-session CRUD operations, Mongoose schemas, and input validation.

**Verification:** Reviewed the generated code, ran the backend, and tested API endpoints using Postman.

### Prompt 2 – Authentication and Security

**Prompt:**

> Implement JWT authentication, bcrypt password hashing, protected routes, and user-specific access control for a MERN application.

**Verification:** Tested registration, login, invalid tokens, unauthorized access, and user-specific session access.

### Prompt 3 – React Frontend Development

**Prompt:**

> Create a responsive React dashboard for a Smart Study Planner with authentication, study-session management, and daily progress tracking.

**Verification:** Tested frontend navigation, forms, dashboard updates, and responsive layouts.

### Prompt 4 – Debugging and Integration

**Prompt:**

> Help debug React and Express integration issues involving API requests, CORS, JWT authorization, environment variables, and cloud deployment.

**Verification:** Reviewed configuration, corrected integration issues, and checked live frontend-backend communication.

AI-generated suggestions were reviewed, modified where necessary, and tested before being integrated into the application.

---

## 📚 Key Learning Outcomes

Through this project, I gained practical experience in:

- Full-stack MERN application development.
- React components, hooks, and routing.
- REST API development with Express.js.
- MongoDB and Mongoose integration.
- JWT authentication and authorization.
- Secure password management.
- Frontend and backend integration.
- API testing with Postman.
- Git and GitHub version control.
- Environment configuration.
- Cloud deployment using Vercel and Render.
- AI-assisted development and debugging.

---

## 🔮 Future Enhancements

- Calendar-based study planning.
- Weekly and monthly progress analytics.
- Personalized study recommendations.
- Study streak tracking.
- Enhanced notification options.
- Advanced productivity reports.

---

## 👩‍💻 Author

### K. Reshmitha

**B.Tech – Artificial Intelligence and Data Science**

Aspiring Data Analyst | AI & ML Enthusiast | Full-Stack Development Learner

<p>
<a href="https://github.com/kukatireshmitha986-create">
<img src="https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white"/>
</a>
<a href="https://linkedin.com/in/kukati-reshmitha-724686335">
<img src="https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white"/>
</a>
</p>

---

<p align="center">
  <strong>⭐ If you find this project interesting, consider giving it a star!</strong>
  <br/><br/>
  Built with dedication using the MERN Stack and AI-assisted development.
  <br/>
  <strong>StudyFlow – Plan Better. Learn Smarter. Track Your Progress.</strong>
</p>
