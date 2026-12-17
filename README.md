 <div align="center">

# 🚀 StudyFlow

### Smart Study Planner | Plan Better. Learn Smarter. Track Your Progress.

**A full-stack MERN application designed to help students organize study schedules, manage learning sessions, and track daily academic progress.**

<br/>

[![Live Demo](https://img.shields.io/badge/🌐_Live_Demo-Visit_StudyFlow-2563EB?style=for-the-badge)](https://study-flow-red-eta.vercel.app/)
[![Backend](https://img.shields.io/badge/Backend-Render-6C47FF?style=for-the-badge)](https://studyflow-backend-qnxc.onrender.com/)
[![GitHub](https://img.shields.io/badge/Source_Code-GitHub-181717?style=for-the-badge&logo=github)](https://github.com/kukatireshmitha986-create/StudyFlow)

<br/>

![React](https://img.shields.io/badge/React-Frontend-61DAFB?style=flat&logo=react&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-Backend-339933?style=flat&logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express.js-API-000000?style=flat&logo=express)
![MongoDB](https://img.shields.io/badge/MongoDB-Database-47A248?style=flat&logo=mongodb&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-Authentication-000000?style=flat&logo=jsonwebtokens)
![Vercel](https://img.shields.io/badge/Vercel-Deployed-000000?style=flat&logo=vercel)
![Render](https://img.shields.io/badge/Render-Deployed-46E3B7?style=flat&logo=render&logoColor=black)

</div>

---

## ✨ About the Project

**StudyFlow** is a Smart Study Planner developed using the **MERN Stack (MongoDB, Express.js, React.js, and Node.js)** as part of the She Builds – MERN Stack with AI-Assisted Development project.

Managing multiple subjects, organizing study schedules, and maintaining consistent learning habits can be challenging for students.

StudyFlow provides a centralized platform where students can plan their learning activities, manage study sessions, set reminder times, and monitor their daily progress.

### 🎯 The Goal

To build a practical, secure, and responsive study management application that makes daily learning more organized and productive.

---

## 🌟 Key Features

<table>
<tr>
<td width="50%">

### 🔐 Secure Authentication
- User registration and login
- Password hashing with bcryptjs
- JWT-based authentication
- Protected routes
- User-specific data access

</td>
<td width="50%">

### 📚 Study Management
- Create study sessions
- View personal sessions
- Edit session details
- Delete sessions
- Manage Pending and Completed status

</td>
</tr>
<tr>
<td width="50%">

### ⏰ Smart Reminders
- Set reminder times
- Due Now indicators
- Overdue indicators
- In-app reminder display

</td>
<td width="50%">

### 📊 Progress Dashboard
- Today's study sessions
- Completed session count
- Pending session tracking
- Completed study duration
- Daily learning progress

</td>
</tr>
<tr>
<td width="50%">

### 🎨 Responsive Interface
- React component-based UI
- Interactive dashboard
- Organized forms
- Responsive mobile layout

</td>
<td width="50%">

### 🔗 Full-Stack Integration
- RESTful API architecture
- Fetch API communication
- Async/await operations
- MongoDB database integration

</td>
</tr>
</table>

> **Reminder note:** StudyFlow currently provides in-app reminder indicators. Email, SMS, and push notifications are not implemented.

---

## 🖥️ Application Preview

### 01. User Registration & Login

<table>
<tr>
<td width="50%">
<p align="center"><b>Registration</b></p>
<img src="screenshots/17-register.png" alt="StudyFlow Registration" width="100%"/>
</td>
<td width="50%">
<p align="center"><b>Login</b></p>
<img src="screenshots/16-login.png" alt="StudyFlow Login" width="100%"/>
</td>
</tr>
</table>

### 02. Smart Dashboard

<p align="center">
<img src="screenshots/31-live-final-dashboard.png" alt="StudyFlow Dashboard" width="90%"/>
</p>

*View today's sessions, completion status, and study progress in one place.*

### 03. Create Study Sessions

<p align="center">
<img src="screenshots/26-live-add-session.png" alt="Add Study Session" width="90%"/>
</p>

*Organize subjects, topics, study dates, durations, and reminder times.*

### 04. Track Completed Sessions

<p align="center">
<img src="screenshots/28-live-completed-session.png" alt="Completed Study Session" width="90%"/>
</p>

*Update session status and monitor completed learning activities.*

### 05. Responsive Mobile Interface

<p align="center">
<img src="screenshots/22-mobile-view.png" alt="StudyFlow Mobile View" width="65%"/>
</p>

---

## 🛠️ Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, Vite |
| Styling | CSS |
| Routing | React Router |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas |
| ODM | Mongoose |
| Authentication | JSON Web Token |
| Password Security | bcryptjs |
| API Communication | Fetch API, async/await |
| API Testing | Postman |
| Version Control | Git, GitHub |
| Frontend Hosting | Vercel |
| Backend Hosting | Render |
| AI Assistance | AI-assisted development and debugging |

---

## 🏗️ System Architecture

StudyFlow follows a client-server architecture. The frontend communicates with the backend through RESTful APIs, while MongoDB Atlas stores user and study-session information.

```text
                  STUDYFLOW
                      |
              +----------------+
              | React Frontend |
              |    (Vercel)    |
              +----------------+
                      |
                  Fetch API
                      |
              +----------------+
              | Express Server |
              |    (Render)    |
              +----------------+
                      |
              +----------------+
              | Authentication |
              |   JWT + bcrypt |
              +----------------+
                      |
              +----------------+
              | Mongoose ODM   |
              +----------------+
                      |
              +----------------+
              | MongoDB Atlas  |
              +----------------+
```

### 📂 Project Structure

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

## 🗄️ Database Design

StudyFlow uses MongoDB Atlas with two primary collections.

### User Collection

| Field | Description |
|---|---|
| name | User's name |
| email | Unique email address |
| password | Hashed password |

### StudySession Collection

| Field | Description |
|---|---|
| subject | Study subject |
| topic | Learning topic |
| studyDate | Scheduled date |
| duration | Duration in minutes |
| reminderTime | Reminder time |
| status | Pending / Completed |
| user | Associated user reference |

Each study session is linked to its authenticated user.

---

## 🔌 REST API Documentation

**Production Base URL**

```text
https://studyflow-backend-qnxc.onrender.com
```

### Authentication APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a user |
| POST | `/api/auth/login` | Login a user |

### Study Session APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/sessions` | Create a session |
| GET | `/api/sessions` | Get all personal sessions |
| GET | `/api/sessions/:id` | Get a session by ID |
| PUT | `/api/sessions/:id` | Update a session |
| DELETE | `/api/sessions/:id` | Delete a session |

**Authorization for protected endpoints**

```http
Authorization: Bearer <JWT_TOKEN>
```

### Example Request – Create Session

```json
{
  "subject": "Mathematics",
  "topic": "Calculus",
  "studyDate": "YYYY-MM-DD",
  "duration": 45,
  "reminderTime": "18:00"
}
```

---

## 🔒 Security & Validation

Security and data integrity are important parts of the application.

- Password hashing using bcryptjs.
- JWT-based authentication.
- Protected backend endpoints.
- User-specific study-session access.
- Required-field validation.
- Positive study-duration validation.
- Reminder-time validation.
- Supported session-status validation.
- Invalid session ID handling.
- Environment variables for sensitive configuration.

---

## 🧪 Testing & Quality Assurance

The application was tested through Postman, browser-based testing, and deployment verification.

| Testing Area | Verification |
|---|---|
| Authentication | Registration and login |
| Authorization | Unauthorized and invalid JWT requests |
| CRUD Operations | Create, read, update, delete |
| Validation | Missing and invalid input values |
| Database | MongoDB integration |
| Frontend | Forms, navigation, dashboard |
| Progress | Completed and pending sessions |
| Deployment | Frontend and backend availability |

Postman screenshots are available in the `screenshots/` folder.

---

## ⚙️ Installation & Setup

### Prerequisites

- Node.js and npm
- MongoDB Atlas account or MongoDB instance
- Git
- Visual Studio Code

### 1. Clone the Repository

```bash
git clone https://github.com/kukatireshmitha986-create/StudyFlow.git

cd StudyFlow
```

### 2. Install Backend Dependencies

```bash
cd server
npm install
```

### 3. Configure Backend Environment Variables

Create a `.env` file inside the `server` directory.

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
PORT=5000
```

### 4. Start the Backend

```bash
npm start
```

Backend URL:

```text
http://localhost:5000
```

### 5. Install Frontend Dependencies

Open a new terminal:

```bash
cd client
npm install
```

### 6. Configure Frontend Environment Variables

Create a `.env` file inside the `client` directory.

```env
VITE_API_URL=http://localhost:5000/api
```

### 7. Start the Frontend

```bash
npm run dev
```

Open:

```text
http://localhost:5173
```

Register an account and start using StudyFlow!

---

## ☁️ Deployment

StudyFlow is deployed using cloud hosting services.

| Service | Platform |
|---|---|
| Frontend | Vercel |
| Backend | Render |
| Database | MongoDB Atlas |
| Source Code | GitHub |

### Production Links

- **Frontend:** https://study-flow-red-eta.vercel.app/
- **Backend:** https://studyflow-backend-qnxc.onrender.com/
- **Repository:** https://github.com/kukatireshmitha986-create/StudyFlow

**Deployment environment variables**

Backend:
- `MONGO_URI`
- `JWT_SECRET`
- `JWT_EXPIRES_IN`
- `CLIENT_URL`

Frontend:
- `VITE_API_URL`

Never upload `.env` files, database credentials, or JWT secrets to GitHub.

---

## 🤖 AI-Assisted Development

AI tools were used as development assistants during implementation, debugging, and documentation.

### Prompt 01 – Backend Development

> Build a Smart Study Planner backend using Node.js, Express.js, and MongoDB with user authentication and study-session CRUD APIs.

**Verification:** Reviewed the generated code and tested the endpoints using Postman.

### Prompt 02 – Authentication & Security

> Implement JWT authentication, bcrypt password hashing, protected routes, and user-specific access to study sessions.

**Verification:** Tested login, authorization, invalid tokens, and protected API requests.

### Prompt 03 – React Frontend

> Develop a responsive React application with registration, login, study-session management, and a dashboard displaying daily progress.

**Verification:** Checked page navigation, forms, session operations, and dashboard updates.

### Prompt 04 – Debugging & Integration

> Help identify and fix frontend-backend integration issues involving API URLs, authentication headers, environment variables, and CORS.

**Verification:** Tested API communication and checked the deployed application.

### Responsible AI Usage

AI-generated suggestions were reviewed, tested, and corrected before being incorporated into the application. Final integration and functionality were verified through practical testing.

---

## 🎓 Learning Outcomes

Through this project, I gained practical experience in:

- Full-stack MERN application development.
- React components, state, and effects.
- REST API development using Express.js.
- MongoDB database design and Mongoose.
- JWT authentication and authorization.
- Secure password management.
- Frontend-backend integration.
- Postman API testing.
- Git and GitHub version control.
- Cloud deployment using Vercel and Render.
- AI-assisted coding and debugging.

---

## 🚀 Future Enhancements

- Calendar-based study planning.
- Weekly and monthly productivity analytics.
- Study streak tracking.
- Personalized learning recommendations.
- Additional notification options.

---

## 👩‍💻 Developed By

### K. Reshmitha

**B.Tech – Artificial Intelligence and Data Science**

[![GitHub](https://img.shields.io/badge/GitHub-kukatireshmitha986--create-181717?style=for-the-badge&logo=github)](https://github.com/kukatireshmitha986-create)

[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=for-the-badge&logo=linkedin)](https://linkedin.com/in/kukati-reshmitha-724686335)

---

<div align="center">

### ✨ StudyFlow

**Plan Better. Learn Smarter. Track Your Progress.**

*Built with the MERN Stack and AI-Assisted Development.*

⭐ If you find this project interesting, consider giving the repository a star!

</div>
