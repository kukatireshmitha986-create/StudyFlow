# StudyFlow – Smart Study Planner

<p align="center">
  <strong>A MERN Stack Application for Smarter Study Planning and Student Productivity</strong>
</p>

<p align="center">
  <a href="https://study-flow-red-eta.vercel.app">Live Application</a> •
  <a href="https://github.com/kukatireshmitha986-create/StudyFlow">GitHub Repository</a> •
  <a href="https://studyflow-backend-qnxc.onrender.com/">Backend API</a>
</p>

---

## Overview

**StudyFlow** is a full-stack Smart Study Planner developed using the MERN stack. It helps students organize their learning activities, schedule study sessions, monitor daily progress, and manage their academic tasks through a centralized dashboard.

The application provides secure user authentication, personalized study-session management, in-app reminder indicators, and progress tracking. It is designed to make study planning more organized, accessible, and productive.

The project was developed as part of the **She Builds – MERN Stack with AI-Assisted Development** project.

## Live Demo

| Component | Link |
|---|---|
| Live Frontend | https://study-flow-red-eta.vercel.app |
| Backend API | https://studyflow-backend-qnxc.onrender.com/ |
| GitHub Repository | https://github.com/kukatireshmitha986-create/StudyFlow |

Open the live frontend to register an account and explore the application.

## Key Features

### Authentication and Security
- User registration and login.
- Password hashing using bcrypt.
- JWT-based authentication.
- Protected dashboard and study-session routes.
- User-specific study-session access.
- Secure environment-based configuration.

### Study Session Management
- Create new study sessions.
- View all personal study sessions.
- Edit existing sessions.
- Delete study sessions.
- Update session status between Pending and Completed.
- Store subject, topic, study date, duration, and reminder time.
- Validate user input before saving.

### Smart Dashboard
- View today's study sessions.
- Track completed and pending sessions.
- Monitor total study time.
- View daily learning progress.
- Identify sessions that are due.
- Highlight overdue study sessions.

### Reminder and Progress Tracking
- In-app reminder-time indicators.
- Due Now and Overdue session identification.
- Daily completed-session tracking.
- Completed study duration tracking.

### Responsive User Interface
- React-based interactive interface.
- Organized dashboard and session forms.
- Responsive layouts for different screen sizes.
- Client-side navigation using React Router.

## Technology Stack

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
| Deployment | Vercel, Render |
| Development Tools | Visual Studio Code, Postman, Git, GitHub |
| AI Assistance | AI-assisted coding, debugging, and documentation |

## Application Architecture

StudyFlow follows a client-server architecture using the MERN stack.

```text
                  STUDYFLOW
                      |
          +-----------+-----------+
          |                       |
     React Frontend          Express Backend
       (Vercel)                 (Render)
          |                       |
          |       REST API        |
          +-----------------------+
                                  |
                         Authentication
                           JWT + bcrypt
                                  |
                           Mongoose ODM
                                  |
                           MongoDB Atlas
```

### Project Structure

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

## Screenshots

The following screenshots demonstrate the deployed application and its major features.

### Authentication

| Registration | Login |
|---|---|
| ![Registration](screenshots/25-live-dashboard.png) | ![Login](screenshots/16-login.png) |

### Dashboard and Study Management

| Dashboard | Add Study Session |
|---|---|
| ![Dashboard](screenshots/31-live-final-dashboard.png) | ![Add Session](screenshots/26-live-add-session.png) |

| Completed Session | Edit Session |
|---|---|
| ![Completed Session](screenshots/28-live-completed-session.png) | ![Edit Session](screenshots/29-live-edit-session.png) |

### Additional Testing Evidence

All project screenshots, including API testing, validation, authentication, responsive design, and session-management evidence, are available in the [`screenshots/`](screenshots/) directory.

## API Documentation

The backend exposes RESTful APIs for authentication and study-session management.

**Base URL**

```text
https://studyflow-backend-qnxc.onrender.com
```

### Authentication Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Authenticate an existing user |

### Study Session Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/sessions` | Create a study session |
| GET | `/api/sessions` | Retrieve the authenticated user's sessions |
| GET | `/api/sessions/:id` | Retrieve a specific study session |
| PUT | `/api/sessions/:id` | Update a study session |
| DELETE | `/api/sessions/:id` | Delete a study session |

**Authentication:** Protected study-session requests require a valid JWT access token in the Authorization header.

```text
Authorization: Bearer <your_jwt_token>
```

*Note: The endpoint list should match the routes implemented in the deployed backend.*

## Database Design

StudyFlow uses MongoDB Atlas to store user accounts and study sessions.

### User Collection

| Field | Description |
|---|---|
| name | User's name |
| email | User's email address |
| password | Hashed password |

### StudySession Collection

| Field | Description |
|---|---|
| subject | Study subject |
| topic | Specific topic |
| studyDate | Scheduled study date |
| duration | Study duration in minutes |
| reminderTime | Reminder time |
| status | Pending or Completed |
| user | Reference to the associated user |

Each study session is associated with its authenticated user to maintain user-specific data access.

## Installation and Setup

Follow these steps to run StudyFlow locally.

### Prerequisites

- Node.js and npm
- MongoDB Atlas account or MongoDB connection
- Git
- Visual Studio Code

### 1. Clone the Repository

```bash
git clone https://github.com/kukatireshmitha986-create/StudyFlow.git

cd StudyFlow
```

### 2. Configure the Backend

```bash
cd server

npm install
```

Create a `.env` file inside the `server` directory.

Configure these environment variables:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
PORT=5000
```

Start the backend:

```bash
npm start
```

Backend local URL:

```text
http://localhost:5000
```

### 3. Configure the Frontend

Open another terminal:

```bash
cd client

npm install
```

Create a `.env` file inside the `client` directory:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

Frontend local URL:

```text
http://localhost:5173
```

### 4. Open the Application

Visit:

```text
http://localhost:5173
```

Register a new account and start planning your study sessions.

**Important:** Never commit `.env` files, database credentials, JWT secrets, or private access tokens to GitHub.

## Testing and Validation

The application was tested through API testing and live application verification.

### Authentication Testing
- User registration.
- User login.
- Password hashing.
- Protected route access.
- Unauthorized access handling.
- Invalid JWT handling.

### Study Session Testing
- Create a study session.
- Retrieve all study sessions.
- Retrieve a session by ID.
- Update session details.
- Delete a session.
- Verify deletion.

### Input Validation Testing
- Missing topic.
- Invalid duration.
- Invalid reminder time.
- Invalid session status.
- Invalid session ID.

### Frontend Testing
- Registration and login.
- Dashboard navigation.
- Adding and editing sessions.
- Updating session status.
- Daily progress display.
- Responsive layout.

## AI-Assisted Development

AI tools were used as development assistants to improve implementation, debugging, and documentation.

### Example Development Prompts

**1. Backend Development**

> Help me build a RESTful API using Node.js, Express.js, and MongoDB for a Smart Study Planner. Implement user authentication, study-session CRUD operations, validation, and protected routes.

**2. Authentication and Security**

> Help me implement secure user registration and login using bcrypt password hashing and JWT authentication. Ensure that users can access only their own study sessions.

**3. Frontend Development**

> Help me develop a responsive React dashboard for a Smart Study Planner with study-session management, daily progress tracking, and Pending and Completed status indicators.

**4. Debugging and Integration**

> Help me identify and fix integration issues between my React frontend and Express backend. Check API requests, authentication tokens, environment variables, and deployment configuration.

### Verification of AI-Assisted Output

AI-generated suggestions were reviewed and tested before integration. Corrections were made where necessary, and the application was verified through:

- Manual API testing using Postman.
- Backend and frontend execution.
- MongoDB database verification.
- Authentication and authorization testing.
- Input validation checks.
- Live deployment testing.

AI was used as a supporting development tool; implementation, integration, testing, and final verification were carried out as part of the project workflow.

## Deployment

StudyFlow is deployed using separate hosting services for the frontend and backend.

| Component | Platform |
|---|---|
| Frontend | Vercel |
| Backend | Render |
| Database | MongoDB Atlas |

The frontend communicates with the deployed backend through the configured API URL.

## Future Enhancements

- Calendar-based study planning.
- Advanced productivity analytics.
- Weekly and monthly progress reports.
- Enhanced reminder notifications.
- Personalized study recommendations.

## Learning Outcomes

Through this project, I gained practical experience in:

- Building a full-stack MERN application.
- Developing REST APIs.
- Working with MongoDB and Mongoose.
- Implementing JWT authentication.
- Securing passwords using bcrypt.
- Managing application state in React.
- Integrating frontend and backend services.
- Testing APIs using Postman.
- Deploying full-stack applications.
- Using AI tools responsibly during software development.

## Author

**K. Reshmitha**  
B.Tech – Artificial Intelligence and Data Science

- GitHub: [kukatireshmitha986-create](https://github.com/kukatireshmitha986-create)
- LinkedIn: [K. Reshmitha](https://linkedin.com/in/kukati-reshmitha-724686335)

---

<p align="center">
  <strong>StudyFlow – Plan Better. Learn Smarter. Track Your Progress.</strong>
</p>
