# StudyFlow – Smart Study Planner

**Plan Better. Learn Smarter. Track Your Progress.**

StudyFlow is a full-stack Smart Study Planner built using the MERN stack. It helps students organize study schedules, manage learning sessions, set reminder times, and monitor daily academic progress through an interactive dashboard.

<p align="center">

[![Live Application](https://img.shields.io/badge/Live-Application-brightgreen)](https://study-flow-red-eta.vercel.app/)
[![Frontend](https://img.shields.io/badge/Frontend-React-blue)](https://react.dev/)
[![Backend](https://img.shields.io/badge/Backend-Node.js-green)](https://nodejs.org/)
[![Database](https://img.shields.io/badge/Database-MongoDB-darkgreen)](https://www.mongodb.com/)
[![Deployment](https://img.shields.io/badge/Deployment-Vercel%20%7C%20Render-purple)](https://vercel.com/)

</p>

## 1. Project Overview

StudyFlow was developed as part of the **She Builds – MERN Stack with AI-Assisted Development** project.

Students often find it difficult to maintain consistent study schedules, organize learning activities, remember planned sessions, and measure their daily progress.

StudyFlow addresses these challenges through a centralized web application that allows users to:

- Create and manage personal study sessions.
- Organize subjects and learning topics.
- Schedule study dates, durations, and reminder times.
- Track Pending and Completed sessions.
- Monitor daily study progress.
- Identify Due Now and Overdue sessions.

The application combines secure authentication, RESTful APIs, MongoDB database integration, and a responsive React interface.

## 2. Live Application

| Resource | Link |
|---|---|
| Live Frontend | [StudyFlow Application](https://study-flow-red-eta.vercel.app/) |
| Backend API | [StudyFlow Backend](https://studyflow-backend-qnxc.onrender.com/) |
| GitHub Repository | [StudyFlow Source Code](https://github.com/kukatireshmitha986-create/StudyFlow) |

**Note:** The backend is hosted on Render's free service and may take a short time to respond after a period of inactivity.

## 3. Problem Statement

Students frequently face challenges such as:

- Maintaining a consistent study timetable.
- Organizing subjects and individual learning topics.
- Remembering planned study activities.
- Tracking completed and pending sessions.
- Measuring daily study duration and productivity.

StudyFlow provides a centralized platform to organize these activities and support better study habits.

## 4. Project Objectives

- Develop a full-stack application using the MERN stack.
- Implement user registration and login.
- Build RESTful APIs for study-session management.
- Secure application routes using JWT authentication.
- Store user and study-session information in MongoDB.
- Develop a responsive React dashboard.
- Display daily study progress and reminder indicators.
- Deploy the application using cloud hosting platforms.
- Apply AI-assisted development practices and verify generated suggestions.

## 5. Key Features

### Secure User Authentication
- User registration and login.
- Password hashing using bcryptjs.
- JWT-based authentication.
- Protected dashboard and API routes.
- User-specific study-session access.
- Logout functionality.

### Study Session Management
- Create new study sessions.
- View personal study sessions.
- Edit existing sessions.
- Delete study sessions.
- Change session status between Pending and Completed.
- Store subject, topic, study date, duration, and reminder time.

### Smart Dashboard
- View today's study sessions.
- Track completed and pending sessions.
- Monitor completed study duration.
- View daily learning progress.
- Identify Due Now sessions.
- Highlight Overdue sessions.

### In-App Reminder Indicators
- Set a reminder time for each study session.
- Display Due Now and Overdue indicators.
- Monitor scheduled study activities.
- Reflect session status in the dashboard.

### Responsive User Interface
- React-based interactive interface.
- Reusable React components.
- Organized dashboard and session forms.
- Client-side navigation using React Router.
- Responsive layouts for different screen sizes.

## 6. Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, Vite |
| Styling | CSS |
| Routing | React Router |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas |
| ODM | Mongoose |
| Authentication | JSON Web Token (JWT) |
| Password Security | bcryptjs |
| API Communication | Fetch API, async/await |
| API Testing | Postman |
| Version Control | Git, GitHub |
| Code Editor | Visual Studio Code |
| Frontend Deployment | Vercel |
| Backend Deployment | Render |
| AI Assistance | AI-assisted coding, debugging, and documentation |

## 7. System Architecture

StudyFlow follows a client-server architecture.

The React frontend communicates with the Express backend through RESTful APIs. The backend handles authentication, request validation, application logic, and database operations.

```text
                 STUDYFLOW
                     |
              React Frontend
                  Vercel
                     |
                 Fetch API
                     |
                REST APIs
                     |
              Express Server
                  Render
                     |
             Authentication
                JWT + bcrypt
                     |
                Mongoose
                     |
               MongoDB Atlas
```

### Application Workflow

1. The user interacts with the React frontend.
2. The frontend sends HTTP requests to the backend.
3. The backend validates requests and authenticates users.
4. Mongoose communicates with MongoDB Atlas.
5. The backend returns JSON responses.
6. The frontend updates the interface using the returned data.

## 8. Project Structure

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
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
├── screenshots/
├── .gitignore
└── README.md
```

## 9. Application Screenshots

The following screenshots demonstrate the application's main pages and functionality.

### 9.1 User Authentication

| Registration Page | Login Page |
|---|---|
| ![Registration Page](screenshots/17-register.png) | ![Login Page](screenshots/16-login.png) |

### 9.2 Dashboard

![StudyFlow Dashboard](screenshots/31-live-final-dashboard.png)

The dashboard provides an overview of daily study activities, session status, and learning progress.

### 9.3 Add Study Session

![Add Study Session](screenshots/26-live-add-session.png)

### 9.4 Completed Study Session

![Completed Study Session](screenshots/28-live-completed-session.png)

### 9.5 Responsive Interface

![Responsive Mobile View](screenshots/22-mobile-view.png)

### 9.6 API Testing Evidence

The `screenshots/` directory also contains Postman evidence for registration, login, study-session CRUD operations, authorization, and input validation.

[View all project screenshots](screenshots/)

## 10. Database Design

StudyFlow uses MongoDB Atlas to store user information and study-session records.

### User Model

| Field | Description |
|---|---|
| name | User's name |
| email | User's email address |
| password | Hashed password |

### StudySession Model

| Field | Description |
|---|---|
| subject | Study subject |
| topic | Specific learning topic |
| studyDate | Scheduled study date |
| duration | Study duration in minutes |
| reminderTime | Scheduled reminder time |
| status | Pending or Completed |
| user | Reference to the associated user |

Each study session is associated with its respective user. Protected backend routes ensure that users can access and manage only their own sessions.

## 11. REST API Documentation

### Base URL

```text
https://studyflow-backend-qnxc.onrender.com
```

### 11.1 Authentication Endpoints

| HTTP Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Authenticate an existing user |

### 11.2 Study Session Endpoints

All study-session endpoints require a valid JWT token.

| HTTP Method | Endpoint | Description |
|---|---|---|
| POST | `/api/sessions` | Create a study session |
| GET | `/api/sessions` | Retrieve personal study sessions |
| GET | `/api/sessions/:id` | Retrieve a specific study session |
| PUT | `/api/sessions/:id` | Update a study session |
| DELETE | `/api/sessions/:id` | Delete a study session |

### 11.3 Authentication Header

Protected requests require a valid JWT access token.

```http
Authorization: Bearer <your_jwt_token>
```

### 11.4 Example Request – Create Study Session

```json
{
  "subject": "Mathematics",
  "topic": "Calculus",
  "studyDate": "2026-12-17",
  "duration": 45,
  "reminderTime": "18:00"
}
```

The backend validates the request and associates the new session with the authenticated user.

## 12. Security and Input Validation

Security and data integrity were important considerations during development.

- Passwords are hashed using bcryptjs before storage.
- JWT tokens are used for authentication.
- Authentication middleware protects study-session endpoints.
- User-specific access prevents cross-user session management.
- Required fields are validated.
- Study duration must be a valid positive value.
- Reminder time is validated.
- Session status is restricted to supported values.
- Invalid session identifiers are handled.
- Sensitive configuration values are maintained in environment variables.

## 13. Testing and Quality Assurance

The application was tested using Postman, browser-based verification, and live deployment checks.

### Authentication Testing
- User registration.
- User login.
- Password hashing verification.
- Unauthorized request handling.
- Invalid JWT handling.
- Protected route verification.

### CRUD Testing
- Create a study session.
- Retrieve all study sessions.
- Retrieve a session by ID.
- Update session information.
- Delete a study session.
- Verify successful deletion.

### Input Validation Testing
- Missing required fields.
- Invalid duration.
- Invalid reminder time.
- Invalid session status.
- Invalid session ID.

### Frontend Testing
- Registration and login.
- Dashboard access.
- Add and edit session functionality.
- Session status updates.
- Daily progress display.
- Responsive layout verification.

Screenshots of test cases and results are included in the repository.

## 14. Local Installation and Setup

Follow these steps to run StudyFlow locally.

### Prerequisites

- Node.js and npm.
- MongoDB Atlas account or an accessible MongoDB instance.
- Git.
- Visual Studio Code.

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

Use your own MongoDB connection string and a strong JWT secret. Never publish real credentials.

### Step 4: Start the Backend

```bash
npm start
```

The backend will run at:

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

Open the application in your browser:

```text
http://localhost:5173
```

Register an account and start organizing your study sessions.

## 15. Deployment Configuration

StudyFlow is deployed using separate frontend and backend hosting services.

| Component | Platform | Configuration |
|---|---|---|
| Frontend | Vercel | Root directory: `client` |
| Backend | Render | Root directory: `server` |
| Database | MongoDB Atlas | Cloud database |

### Backend Environment Variables

Configure the following variables in the Render service:

- `MONGO_URI`
- `JWT_SECRET`
- `JWT_EXPIRES_IN`
- `CLIENT_URL`

Render provides the `PORT` environment variable for the deployed service.

### Frontend Environment Variables

Configure the following variable in Vercel:

```env
VITE_API_URL=https://studyflow-backend-qnxc.onrender.com/api
```

The frontend communicates with the deployed backend through this configured API URL.

## 16. AI-Assisted Development

AI tools were used as development assistants throughout the project to support coding, debugging, problem-solving, and documentation.

The following prompts represent important AI-assisted development tasks.

### Prompt 1 – Backend Development

**Prompt:**

> Build a Smart Study Planner backend using Node.js, Express.js, and MongoDB. Implement user registration, login, study-session CRUD APIs, Mongoose schemas, request validation, and protected routes.

**Verification:** Reviewed the generated backend structure, ran the server, and tested registration, login, and CRUD endpoints using Postman.

### Prompt 2 – Authentication and Security

**Prompt:**

> Implement secure authentication using bcrypt password hashing and JWT. Create authentication middleware and ensure that each user can access and manage only their own study sessions.

**Verification:** Checked password hashing, tested valid and invalid JWT requests, and verified protected API access.

### Prompt 3 – React Frontend

**Prompt:**

> Develop a responsive React-based Smart Study Planner with registration, login, protected dashboard, add/edit session forms, and daily study progress tracking.

**Verification:** Ran the frontend, tested navigation and session management, and checked dashboard updates and responsive layouts.

### Prompt 4 – Debugging and Integration

**Prompt:**

> Help debug integration issues between a React frontend and Express backend. Review API requests, JWT authorization, environment variables, CORS configuration, and deployment-related errors.

**Verification:** Checked API configuration, resolved integration issues, tested frontend-backend communication, and verified the deployed application.

AI-generated suggestions were reviewed and tested before being integrated. AI tools supported the development process; implementation, integration, testing, and final verification were part of the project workflow.

## 17. Learning Outcomes

Developing StudyFlow provided practical experience in:

- Full-stack web application development.
- React component-based development.
- Node.js and Express backend development.
- RESTful API design and implementation.
- MongoDB database integration.
- Mongoose schema design and validation.
- JWT authentication and authorization.
- Secure password hashing.
- Frontend-backend integration.
- API testing using Postman.
- Environment variable management.
- Git and GitHub version control.
- Full-stack deployment using Vercel and Render.
- Responsible AI-assisted software development.

## 18. Future Enhancements

Potential improvements include:

- Calendar-based study scheduling.
- Weekly and monthly productivity reports.
- Advanced learning analytics.
- Enhanced notification options.
- Personalized study recommendations.
- Study streak tracking.

## 19. Author

**K. Reshmitha**

B.Tech – Artificial Intelligence and Data Science

- **GitHub:** [kukatireshmitha986-create](https://github.com/kukatireshmitha986-create)
- **LinkedIn:** [K. Reshmitha](https://linkedin.com/in/kukati-reshmitha-724686335)

---

**StudyFlow – Plan Better. Learn Smarter. Track Your Progress.**

Built as a full-stack learning project using MERN technologies and AI-assisted development.
