# StudyFlow – Smart Study Planner

### Plan Better. Learn Smarter. Track Your Progress.

A full-stack MERN application that helps students organize study schedules, manage learning sessions, set in-app reminders, and track daily academic progress.

<p align="center">

[![React](https://img.shields.io/badge/React-Frontend-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-Build_Tool-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![Node.js](https://img.shields.io/badge/Node.js-Backend-339933?logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express.js-API-000000?logo=express)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Database-47A248?logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![Vercel](https://img.shields.io/badge/Frontend-Vercel-black?logo=vercel)](https://vercel.com/)
[![Render](https://img.shields.io/badge/Backend-Render-purple)](https://render.com/)

</p>

**Live Application:** [Open StudyFlow](https://study-flow-red-eta.vercel.app/)

**GitHub Repository:** [View Source Code](https://github.com/kukatireshmitha986-create/StudyFlow)

**Backend API:** [Open Backend API](https://studyflow-backend-qnxc.onrender.com/)

---

## 1. Project Overview

StudyFlow is a Smart Study Planner developed using the MERN stack: MongoDB, Express.js, React.js, and Node.js.

Students often struggle to organize their study schedules, remember planned learning activities, and monitor their academic progress. StudyFlow addresses these challenges through a centralized web application where users can create study sessions, manage learning topics, set reminder times, and monitor daily productivity.

The application combines secure authentication, personalized study-session management, in-app reminder indicators, and an interactive dashboard to provide an organized study-planning experience.

| Project Information | Details |
|---|---|
| Project Name | StudyFlow – Smart Study Planner |
| Program | She Builds – MERN Stack with AI-Assisted Development |
| Application Type | Full-Stack Web Application |
| Frontend | React.js and Vite |
| Backend | Node.js and Express.js |
| Database | MongoDB Atlas |
| Authentication | JWT and bcryptjs |
| API Testing | Postman |
| Deployment | Vercel and Render |

## 2. Live Application

StudyFlow is deployed using cloud hosting platforms.

| Component | Link |
|---|---|
| Live Application | [StudyFlow Website](https://study-flow-red-eta.vercel.app/) |
| Backend API | [StudyFlow Backend](https://studyflow-backend-qnxc.onrender.com/) |
| GitHub Repository | [StudyFlow Source Code](https://github.com/kukatireshmitha986-create/StudyFlow) |

The frontend is deployed on Vercel, the backend is hosted on Render, and MongoDB Atlas is used for cloud database storage.

**Note:** The Render free service may take some time to respond after a period of inactivity.

## 3. Problem Statement

Students frequently face difficulties with:

- Maintaining a consistent study schedule.
- Organizing subjects and individual learning topics.
- Remembering planned study activities.
- Tracking completed and pending sessions.
- Measuring daily study time and productivity.

StudyFlow provides a centralized solution to organize these activities and help students develop better study habits.

## 4. Project Objectives

- Build a full-stack web application using the MERN stack.
- Implement secure user registration and login.
- Develop complete study-session CRUD operations.
- Protect user-specific information using JWT authentication.
- Display daily study progress through an interactive dashboard.
- Implement in-app reminder-time indicators.
- Integrate the frontend, backend, and cloud database.
- Deploy the application using cloud hosting platforms.
- Apply AI-assisted development practices and verify generated suggestions.

## 5. Key Features

### 5.1 Secure User Authentication

- User registration and login.
- Password hashing using bcryptjs.
- JWT-based authentication.
- Protected dashboard and API routes.
- User-specific study-session access.
- Logout and authentication-state management.

### 5.2 Study Session Management

- Create new study sessions.
- View personal study sessions.
- Edit existing study sessions.
- Delete study sessions.
- Update session status between Pending and Completed.
- Store subject, topic, study date, duration, and reminder time.

### 5.3 Smart Dashboard

- View today's study sessions.
- Track completed and pending sessions.
- Monitor completed study duration.
- View daily learning progress.
- Identify sessions that are due.
- Highlight overdue sessions.

### 5.4 In-App Reminder Indicators

- Set a reminder time for each study session.
- Identify sessions that have reached their reminder time.
- Display Due Now and Overdue indicators.
- Reflect session status in the dashboard.

### 5.5 Progress Tracking

- Count completed study sessions.
- Track completed study duration.
- Compare completed and pending sessions.
- Display daily learning progress.

### 5.6 Responsive User Interface

- Interactive React-based interface.
- Organized dashboard and session forms.
- Reusable React components.
- Responsive layouts for different screen sizes.
- Client-side navigation using React Router.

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
| Development Environment | Visual Studio Code |
| Version Control | Git, GitHub |
| Frontend Deployment | Vercel |
| Backend Deployment | Render |
| AI Assistance | AI-assisted coding, debugging, and documentation |

## 7. System Architecture

StudyFlow follows a client-server architecture. The React frontend communicates with the Express backend through RESTful APIs. The backend handles authentication, request validation, application logic, and database operations.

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
                 Express.js Server
                      Render
                         |
                 Authentication
                   JWT + bcrypt
                         |
                   Mongoose ODM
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

The following screenshots demonstrate the application's main interface and functionality.

### 9.1 User Registration

![StudyFlow Registration](screenshots/17-register.png)

### 9.2 User Login

![StudyFlow Login](screenshots/16-login.png)

### 9.3 Main Dashboard

![StudyFlow Dashboard](screenshots/31-live-final-dashboard.png)

The dashboard provides an overview of daily study activities, session statuses, and learning progress.

### 9.4 Add Study Session

![Add Study Session](screenshots/26-live-add-session.png)

### 9.5 Completed Study Session

![Completed Study Session](screenshots/28-live-completed-session.png)

### 9.6 Responsive Interface

![StudyFlow Mobile View](screenshots/22-mobile-view.png)

Additional Postman screenshots covering authentication, CRUD operations, authorization, and input validation are available in the [screenshots directory](screenshots/).

## 10. Database Design

StudyFlow uses MongoDB Atlas to store user information and study-session records.

### 10.1 User Model

| Field | Description |
|---|---|
| name | User's name |
| email | User's email address |
| password | Hashed password |

### 10.2 StudySession Model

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

**Production Base URL**

```text
https://studyflow-backend-qnxc.onrender.com
```

### 11.1 Authentication Endpoints

| HTTP Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Authenticate an existing user |

### 11.2 Study Session Endpoints

All study-session endpoints require authentication.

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

### 11.4 Example API Request

Create a study session:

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

The application was tested using Postman, browser-based verification, and deployment checks.

### 13.1 Authentication Testing

- User registration.
- User login.
- Password hashing verification.
- Unauthorized request handling.
- Invalid JWT handling.
- Protected route verification.

### 13.2 CRUD Testing

- Create a study session.
- Retrieve all study sessions.
- Retrieve a session by ID.
- Update session information.
- Delete a study session.
- Verify successful deletion.

### 13.3 Input Validation Testing

- Missing topic.
- Invalid duration.
- Invalid reminder time.
- Invalid session status.
- Invalid session ID.

### 13.4 Frontend Testing

- Registration and login.
- Dashboard access.
- Add and edit session functionality.
- Session status updates.
- Daily progress display.
- Responsive layout verification.

Screenshots of the test cases and their results are included in the repository.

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

Open another terminal from the project root:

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

## 15. Deployment Configuration

StudyFlow is deployed using separate frontend and backend hosting services.

| Component | Platform | Configuration |
|---|---|---|
| Frontend | Vercel | Root directory: `client` |
| Backend | Render | Root directory: `server` |
| Database | MongoDB Atlas | Cloud database |

### 15.1 Backend Environment Variables

Configure the following variables in the Render service:

- `MONGO_URI`
- `JWT_SECRET`
- `JWT_EXPIRES_IN`
- `CLIENT_URL`

Render provides the `PORT` environment variable for the deployed service.

### 15.2 Frontend Environment Variables

Configure the following variable in Vercel:

- `VITE_API_URL`

Production API URL:

```text
https://studyflow-backend-qnxc.onrender.com/api
```

The frontend communicates with the deployed backend through this configured API URL.

## 16. Test Login

The application supports individual user registration and login.

For evaluation, use a dedicated demo account created through the registration page.

| Detail | Value |
|---|---|
| Application URL | [StudyFlow](https://study-flow-red-eta.vercel.app/) |
| Demo Email | Replace with your verified demo account email |
| Demo Password | Replace with your verified demo account password |

**Important:** Replace both placeholders with the credentials of a working demo account before submission. Do not publish your personal account password or sensitive credentials.

## 17. AI-Assisted Development

AI tools were used as development assistants throughout the project to support coding, debugging, problem-solving, and documentation.

### Prompt 1 – Backend Development

> Build a Smart Study Planner backend using Node.js, Express.js, and MongoDB. Implement user registration, login, study-session CRUD APIs, Mongoose schemas, request validation, and protected routes.

**Verification and correction:** Reviewed the generated routes and controller logic, then tested registration, login, and CRUD endpoints using Postman.

### Prompt 2 – Authentication and Security

> Implement secure authentication using bcrypt password hashing and JWT. Create authentication middleware and ensure that each user can access and manage only their own study sessions.

**Verification and correction:** Checked password hashing, tested protected endpoints with valid and invalid JWTs, and verified user-specific access.

### Prompt 3 – React Frontend

> Develop a responsive React-based Smart Study Planner with registration, login, protected dashboard, add/edit session forms, and daily study progress tracking.

**Verification and correction:** Ran the frontend, checked form interactions, verified authentication flow, and tested frontend-backend API integration.

### Prompt 4 – Debugging and Deployment

> Help debug integration issues between a React frontend and Express backend. Review API requests, JWT authorization, environment variables, CORS configuration, and deployment-related errors.

**Verification and correction:** Checked environment-variable configuration, resolved integration and deployment issues, and verified the deployed application.

### Responsible AI Usage

AI-generated code and recommendations were reviewed before integration. The implementation was checked through:

- Running the backend and frontend.
- Testing API endpoints with Postman.
- Verifying database operations.
- Checking authentication and authorization.
- Testing invalid inputs.
- Debugging frontend-backend integration.
- Verifying the deployed application.

AI tools supported development, while implementation, integration, testing, and final verification were part of the project workflow.

## 18. Learning Outcomes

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

## 19. Future Enhancements

Potential improvements include:

- Calendar-based study scheduling.
- Weekly and monthly productivity reports.
- Advanced learning analytics.
- Enhanced notification options.
- Personalized study recommendations.
- Study streak tracking.

## 20. Author

**K. Reshmitha**

B.Tech – Artificial Intelligence and Data Science

- **GitHub:** [kukatireshmitha986-create](https://github.com/kukatireshmitha986-create)
- **LinkedIn:** [K. Reshmitha](https://linkedin.com/in/kukati-reshmitha-724686335)

---

### StudyFlow – Plan Better. Learn Smarter. Track Your Progress.

*Built as a full-stack learning project using MERN technologies and AI-assisted development.*
