# StudyFlow – Smart Study Planner

### Plan Better. Learn Smarter. Track Your Progress.

A full-stack MERN application that helps students organize study schedules, manage learning sessions, set reminder times, and monitor daily academic progress through a personalized dashboard.

<p align="center">

  **Live Application:** https://study-flow-red-eta.vercel.app/

  **Backend API:** https://studyflow-backend-qnxc.onrender.com/

  **GitHub Repository:** https://github.com/kukatireshmitha986-create/StudyFlow

</p>

---

## 1. Project Overview

StudyFlow is a Smart Study Planner developed as part of the **She Builds – MERN Stack with AI-Assisted Development** project.

Students often find it difficult to maintain consistent study schedules, organize learning topics, remember planned activities, and measure their daily progress.

StudyFlow addresses these challenges through a centralized web application where users can:

- Create and manage personalized study sessions.
- Organize subjects and learning topics.
- Set study dates, durations, and reminder times.
- Track pending and completed sessions.
- Identify sessions that are due or overdue.
- Monitor daily study progress through a dashboard.

The application combines React-based frontend development, RESTful APIs, MongoDB database integration, and JWT-based authentication to provide a complete full-stack learning experience.

## 2. Live Application

| Component | Link |
|---|---|
| Live Frontend | [StudyFlow – Live Application](https://study-flow-red-eta.vercel.app/) |
| Backend API | [StudyFlow API](https://studyflow-backend-qnxc.onrender.com/) |
| GitHub Repository | [View Source Code](https://github.com/kukatireshmitha986-create/StudyFlow) |

The backend is hosted on Render's free service and may take a little time to respond after a period of inactivity.

## 3. Problem Statement

Students frequently face challenges such as:

- Maintaining a consistent study routine.
- Organizing multiple subjects and learning topics.
- Remembering scheduled study activities.
- Tracking completed and pending tasks.
- Measuring daily study time and productivity.

StudyFlow provides a simple and organized solution to manage these activities and encourage better study habits.

## 4. Project Objectives

- Develop a full-stack web application using the MERN stack.
- Implement secure user registration and login.
- Build REST APIs for complete study-session CRUD operations.
- Protect user data using JWT authentication.
- Create a personalized study dashboard.
- Implement in-app reminder indicators.
- Track daily study progress.
- Integrate the frontend with the backend.
- Deploy the application using cloud hosting platforms.
- Apply AI-assisted development practices and verify generated suggestions.

## 5. Key Features

### Secure User Authentication

- User registration and login.
- Password hashing using bcryptjs.
- JWT-based authentication.
- Protected application routes and backend APIs.
- User-specific study-session access.
- Logout and authentication-state management.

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
- Identify sessions that are due.
- Highlight overdue sessions.

### In-App Reminder Indicators

- Set a reminder time for each study session.
- Identify sessions that have reached their reminder time.
- Display Due Now and Overdue indicators.
- Reflect session status in the dashboard.

**Note:** Reminders are displayed within the application. Email, SMS, and push notifications are not implemented.

### Daily Progress Tracking

- Count completed study sessions.
- Track completed study duration in minutes.
- Compare completed and pending sessions.
- Display daily study progress.

### Responsive User Interface

- React-based interactive interface.
- Reusable React components.
- Organized dashboard and session forms.
- Responsive layouts for different screen sizes.
- Client-side navigation using React Router.

## 6. Application Screenshots

The following screenshots demonstrate the deployed application's interface and core functionality.

### Registration and Login

| Registration Page | Login Page |
|---|---|
| ![Registration](screenshots/17-register.png) | ![Login](screenshots/16-login.png) |

### Dashboard and Study Progress

![StudyFlow Dashboard](screenshots/31-live-final-dashboard.png)

### Add Study Session

![Add Study Session](screenshots/26-live-add-session.png)

### Completed Study Session

![Completed Study Session](screenshots/28-live-completed-session.png)

### Responsive Mobile Interface

![Mobile View](screenshots/22-mobile-view.png)

Additional screenshots, including Postman API testing, CRUD operations, authentication, and input validation, are available in the [screenshots directory](screenshots/).

## 7. Technology Stack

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

## 8. System Architecture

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
3. The backend authenticates users and validates requests.
4. Mongoose communicates with MongoDB Atlas.
5. The backend returns JSON responses.
6. The frontend updates the interface using the returned data.

## 9. Project Structure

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

### Authentication Endpoints

| HTTP Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Authenticate an existing user |

### Study Session Endpoints

All study-session endpoints require a valid JWT access token.

| HTTP Method | Endpoint | Description |
|---|---|---|
| POST | `/api/sessions` | Create a study session |
| GET | `/api/sessions` | Retrieve personal study sessions |
| GET | `/api/sessions/:id` | Retrieve a specific study session |
| PUT | `/api/sessions/:id` | Update a study session |
| DELETE | `/api/sessions/:id` | Delete a study session |

### Authentication Header

Protected requests require the following authorization header:

```http
Authorization: Bearer <your_jwt_token>
```

### Example: Create Study Session

**Request Body**

```json
{
  "subject": "Mathematics",
  "topic": "Calculus",
  "studyDate": "YYYY-MM-DD",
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

- Missing topic.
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

Postman screenshots demonstrating API requests, responses, authentication, and validation are included in the repository's `screenshots/` directory.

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

Configure the following variables:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
PORT=5000
```

Use your own MongoDB connection string and a strong JWT secret. Never publish real credentials.

### Step 4: Start the Backend

From the `server` directory:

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

From the `client` directory:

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

### Backend Environment Variables – Render

Configure the following environment variables in the Render service:

- `MONGO_URI`
- `JWT_SECRET`
- `JWT_EXPIRES_IN`
- `CLIENT_URL`

Render provides the `PORT` environment variable for the deployed service.

### Frontend Environment Variables – Vercel

Configure:

- `VITE_API_URL`

Production API URL:

```text
https://studyflow-backend-qnxc.onrender.com/api
```

The frontend communicates with the deployed backend through this configured API URL.

## 16. Demo Access

The live application supports user registration and login.

To explore the application:

1. Open the [StudyFlow Live Application](https://study-flow-red-eta.vercel.app/).
2. Register an account using your own details.
3. Log in to access your personal dashboard.
4. Create study sessions and explore the available features.

No shared demo credentials are published in this repository. A dedicated demo account can be provided separately if required.

## 17. AI-Assisted Development

AI tools were used as development assistants throughout the project to support coding, debugging, problem-solving, and documentation.

The following prompts represent key AI-assisted development tasks.

### Prompt 1 – Backend Development

> Build a Smart Study Planner backend using Node.js, Express.js, and MongoDB. Implement user registration, login, study-session CRUD APIs, Mongoose schemas, request validation, and protected routes.

**Verification:** Reviewed the generated implementation, ran the backend, and tested the API endpoints using Postman.

### Prompt 2 – Authentication and Security

> Implement secure authentication using bcrypt password hashing and JWT. Create authentication middleware and ensure that each user can access and manage only their own study sessions.

**Verification:** Tested registration, login, protected routes, unauthorized requests, and invalid JWT handling.

### Prompt 3 – React Frontend

> Develop a responsive React-based Smart Study Planner with registration, login, protected dashboard, add/edit session forms, and daily study progress tracking.

**Verification:** Ran the frontend, checked navigation, tested session management, and verified dashboard updates.

### Prompt 4 – Debugging and Integration

> Help debug integration issues between a React frontend and Express backend. Review API requests, JWT authorization, environment variables, CORS configuration, and deployment-related errors.

**Verification:** Tested frontend-backend communication, corrected integration issues, and checked the deployed application.

### Responsible Use of AI

AI-generated suggestions were reviewed before integration. The implementation was checked through:

- Running the backend and frontend.
- Testing API endpoints with Postman.
- Verifying database operations.
- Checking authentication and authorization.
- Testing invalid inputs.
- Debugging frontend-backend integration.
- Verifying the deployed application.

AI tools supported the development process, while implementation, integration, testing, and final verification were part of the project workflow.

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
- Additional notification options.
- Personalized study recommendations.
- Study streak tracking.

## 20. Author

**K. Reshmitha**

B.Tech – Artificial Intelligence and Data Science

- **GitHub:** [kukatireshmitha986-create](https://github.com/kukatireshmitha986-create)
- **LinkedIn:** [Connect on LinkedIn](https://linkedin.com/in/kukati-reshmitha-724686335)

---

### StudyFlow – Plan Better. Learn Smarter. Track Your Progress.

Built as a full-stack learning project using MERN technologies and AI-assisted development.
