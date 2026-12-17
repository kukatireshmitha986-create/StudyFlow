# StudyFlow – Smart Study Planner

\<p align="center">
&#x20; \<strong>Plan Better. Learn Smarter. Track Your Progress.\</strong>
\</p>

\<p align="center">
&#x20; A full-stack MERN application designed to help students organize study schedules, manage learning sessions, and monitor daily academic progress.
\</p>

\<p align="center">
&#x20; \<a href="[https://study-flow-red-eta.vercel.app/](https://study-flow-red-eta.vercel.app/)">Live Application\</a> •
&#x20; \<a href="[https://github.com/kukatireshmitha986-create/StudyFlow](https://github.com/kukatireshmitha986-create/StudyFlow)">GitHub Repository\</a> •
&#x20; \<a href="[https://studyflow-backend-qnxc.onrender.com/](https://studyflow-backend-qnxc.onrender.com/)">Backend API\</a>
\</p>

\<p align="center">
&#x20; \<img src="[https://img.shields.io/badge/React-Frontend-61DAFB?logo=react&logoColor=black](https://img.shields.io/badge/React-Frontend-61DAFB?logo=react\&logoColor=black)" alt="React">
&#x20; \<img src="[https://img.shields.io/badge/Node.js-Backend-339933?logo=nodedotjs&logoColor=white](https://img.shields.io/badge/Node.js-Backend-339933?logo=nodedotjs\&logoColor=white)" alt="Node.js">
&#x20; \<img src="[https://img.shields.io/badge/Express.js-API-000000?logo=express](https://img.shields.io/badge/Express.js-API-000000?logo=express)" alt="Express">
&#x20; \<img src="[https://img.shields.io/badge/MongoDB-Database-47A248?logo=mongodb&logoColor=white](https://img.shields.io/badge/MongoDB-Database-47A248?logo=mongodb\&logoColor=white)" alt="MongoDB">
&#x20; \<img src="[https://img.shields.io/badge/Deployment-Vercel%20%7C%20Render-000000](https://img.shields.io/badge/Deployment-Vercel%20%7C%20Render-000000)" alt="Deployment">
\</p>

---

## 1. Project Overview

**StudyFlow** is a Smart Study Planner developed using the **MERN (MongoDB, Express.js, React.js, Node.js) stack**.

Students often struggle to organize their study schedules, remember planned learning activities, and measure their daily productivity. StudyFlow addresses these challenges through a centralized platform where users can schedule study sessions, manage topics, set reminder times, and monitor their learning progress.

The application combines secure authentication, personalized study-session management, in-app reminder indicators, and an interactive dashboard to provide a structured study-planning experience.

**Project:** Smart Study Planner
**Program:** She Builds – MERN Stack with AI-Assisted Development
**Application Type:** Full-Stack Web Application
**Deployment:** Vercel, Render, and MongoDB Atlas

## 2. Live Application

| Component         | Link                                                                            |
| ----------------- | ------------------------------------------------------------------------------- |
| Live Application  | [StudyFlow](https://study-flow-red-eta.vercel.app/)                             |
| Backend API       | [StudyFlow API](https://studyflow-backend-qnxc.onrender.com/)                   |
| GitHub Repository | [StudyFlow Source Code](https://github.com/kukatireshmitha986-create/StudyFlow) |

Visit the live application, register an account, and start organizing your study sessions.

*Note: The backend is hosted on Render's free service and may take a little time to respond after a period of inactivity.*

## 3. Problem Statement

Students frequently face difficulties with:

- Maintaining a consistent study schedule.
- Organizing subjects and individual learning topics.
- Remembering planned study activities.
- Tracking completed and pending sessions.
- Measuring daily study time and productivity.

StudyFlow provides a simple, centralized solution to organize these activities and help students develop better study habits.

## 4. Key Features

### Secure Authentication

- User registration and login.
- Password hashing using bcryptjs.
- JWT-based authentication.
- Protected application routes.
- User-specific study-session access.
- Logout and authentication-state management.

### Study Session Management

- Create study sessions.
- View personal study sessions.
- Edit existing sessions.
- Delete study sessions.
- Update study status between Pending and Completed.
- Maintain subject, topic, study date, duration, and reminder time.

### Smart Dashboard

- View today's study sessions.
- Track completed and pending sessions.
- Monitor daily study duration.
- View learning progress.
- Identify sessions that are due.
- Highlight overdue sessions.

### Reminder Indicators

- Set a reminder time for each study session.
- Identify sessions that have reached their reminder time.
- Display Due Now and Overdue indicators.
- Automatically reflect session status in the dashboard.

### Progress Tracking

- Count completed study sessions.
- Track total study time.
- Compare completed and pending sessions.
- Display daily learning progress.

### Responsive Interface

- React-based interactive user interface.
- Organized dashboard.
- Reusable components.
- Responsive layouts for different screen sizes.
- Client-side navigation using React Router.

## 5. Technology Stack

| Layer               | Technologies                          |
| ------------------- | ------------------------------------- |
| Frontend            | React.js, Vite                        |
| Styling             | CSS                                   |
| Routing             | React Router                          |
| Backend             | Node.js, Express.js                   |
| Database            | MongoDB Atlas                         |
| ODM                 | Mongoose                              |
| Authentication      | JSON Web Token                        |
| Password Security   | bcryptjs                              |
| API Communication   | Fetch API, async/await                |
| Development         | Visual Studio Code                    |
| API Testing         | Postman                               |
| Version Control     | Git and GitHub                        |
| Frontend Deployment | Vercel                                |
| Backend Deployment  | Render                                |
| AI Assistance       | AI-assisted development and debugging |

## 6. System Architecture

StudyFlow follows a client-server architecture. The React frontend communicates with the Express backend through RESTful APIs. The backend handles authentication, validation, business logic, and database operations.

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

### Request Flow

1. The user interacts with the React frontend.
2. The frontend sends HTTP requests to the backend.
3. The backend validates requests and authenticates users.
4. Mongoose communicates with MongoDB Atlas.
5. The backend returns appropriate JSON responses.
6. The frontend updates the interface using the returned data.

## 7. Project Structure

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

## 8. Application Screenshots

The following screenshots demonstrate the deployed application and its core functionality.

### Authentication

| Registration | Login |
| ------------ | ----- |
|              |       |

### Dashboard



### Study Session Management

| Add Session | Edit Session |
| ----------- | ------------ |
|             |              |

### Session Status and Progress

| Completed Session | Updated Session |
| ----------------- | --------------- |
|                   |                 |

### Responsive Interface



Additional API testing, validation, authentication, and deployment screenshots are available in the [`screenshots`](screenshots/) directory.

## 9. Database Design

StudyFlow uses MongoDB Atlas to store user information and study-session records.

### User Model

| Field    | Description          |
| -------- | -------------------- |
| name     | User's name          |
| email    | User's email address |
| password | Hashed password      |

### StudySession Model

| Field        | Description                      |
| ------------ | -------------------------------- |
| subject      | Study subject                    |
| topic        | Specific learning topic          |
| studyDate    | Scheduled study date             |
| duration     | Study duration in minutes        |
| reminderTime | Scheduled reminder time          |
| status       | Pending or Completed             |
| user         | Reference to the associated user |

Each study session is linked to its respective user. Protected backend routes ensure that users can access and manage only their own sessions.

## 10. REST API Documentation

**Base URL**

```text
https://studyflow-backend-qnxc.onrender.com
```

### Authentication APIs

| HTTP Method | Endpoint             | Description         |
| ----------- | -------------------- | ------------------- |
| POST        | `/api/auth/register` | Register a new user |
| POST        | `/api/auth/login`    | Authenticate a user |

### Study Session APIs

| HTTP Method | Endpoint            | Description                    | Authentication |
| ----------- | ------------------- | ------------------------------ | -------------- |
| POST        | `/api/sessions`     | Create a study session         | Required       |
| GET         | `/api/sessions`     | Retrieve all personal sessions | Required       |
| GET         | `/api/sessions/:id` | Retrieve a session by ID       | Required       |
| PUT         | `/api/sessions/:id` | Update a study session         | Required       |
| DELETE      | `/api/sessions/:id` | Delete a study session         | Required       |

### Authentication Header

Protected requests require a valid JWT token.

```http
Authorization: Bearer <your_jwt_token>
```

### Example API Request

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

## 11. Security and Validation

Security and data integrity were important considerations during development.

- Passwords are hashed using bcryptjs before storage.
- JWT tokens are used for authentication.
- Middleware protects study-session endpoints.
- User-specific access prevents cross-user session management.
- Required fields are validated.
- Study duration must be a valid positive value.
- Reminder time is validated.
- Session status is restricted to supported values.
- Invalid session identifiers are handled.
- Sensitive configuration values are maintained in environment variables.

## 12. Testing and Quality Assurance

The application was tested using Postman, browser-based verification, and live deployment checks.

### Authentication Testing

- Successful user registration.
- Successful user login.
- Password hashing verification.
- Unauthorized request handling.
- Invalid JWT handling.
- Protected route verification.

### CRUD Testing

- Create a study session.
- Retrieve all study sessions.
- Retrieve an individual session.
- Update session information.
- Delete a study session.
- Verify successful deletion.

### Validation Testing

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

Screenshots of the test cases and their results are included in the repository.

## 13. Local Installation and Setup

Follow these steps to run the project locally.

### Prerequisites

- Node.js and npm.
- MongoDB Atlas account or accessible MongoDB instance.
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

Open another terminal:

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

Register an account and begin using StudyFlow.

## 14. Deployment Configuration

StudyFlow is deployed using separate frontend and backend hosting services.

| Service  | Platform      | Configuration            |
| -------- | ------------- | ------------------------ |
| Frontend | Vercel        | Root directory: `client` |
| Backend  | Render        | Root directory: `server` |
| Database | MongoDB Atlas | Cloud database           |

### Backend Environment Variables

Configure these variables in the Render service:

- `MONGO_URI`
- `JWT_SECRET`
- `JWT_EXPIRES_IN`
- `CLIENT_URL`

Render supplies the `PORT` environment variable for the deployed service.

### Frontend Environment Variables

Configure the following variable in Vercel:

- `VITE_API_URL`

Production API URL:

```text
https://studyflow-backend-qnxc.onrender.com/api
```

The frontend communicates with the deployed backend through this configured API URL.

## 15. AI-Assisted Development

AI tools were used as development assistants throughout the project to support coding, debugging, problem-solving, and documentation.

### Prompt 1 – Backend Development

> Build a Smart Study Planner backend using Node.js, Express.js, and MongoDB. Implement user registration, login, study-session CRUD APIs, Mongoose schemas, request validation, and protected routes.

### Prompt 2 – Authentication and Security

> Implement secure authentication using bcrypt password hashing and JWT. Create authentication middleware and ensure that each user can access and manage only their own study sessions.

### Prompt 3 – React Frontend

> Develop a responsive React-based Smart Study Planner with registration, login, protected dashboard, add/edit session forms, and daily study progress tracking.

### Prompt 4 – Debugging and Integration

> Help debug integration issues between a React frontend and Express backend. Review API requests, JWT authorization, environment variables, CORS configuration, and deployment-related errors.

### Verification of AI-Generated Suggestions

AI-generated code and recommendations were reviewed before integration. The implementation was checked through:

- Running the backend and frontend.
- Testing API endpoints with Postman.
- Verifying database operations.
- Checking authentication and authorization.
- Testing invalid inputs.
- Debugging frontend-backend integration.
- Verifying the deployed application.

AI tools supported development, while implementation, integration, testing, and final verification were part of the project workflow.

## 16. Learning Outcomes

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

## 17. Future Enhancements

Potential improvements include:

- Calendar-based study scheduling.
- Weekly and monthly productivity reports.
- Advanced learning analytics.
- Enhanced notification options.
- Personalized study recommendations.
- Study streak tracking.

## 18. Author

**K. Reshmitha**
B.Tech – Artificial Intelligence and Data Science

- **GitHub:** [kukatireshmitha986-create](https://github.com/kukatireshmitha986-create)
- **LinkedIn:** [K. Reshmitha](https://linkedin.com/in/kukati-reshmitha-724686335)

---

\<p align="center">   \<strong>StudyFlow – Plan Better. Learn Smarter. Track Your Progress.\</strong> \</p>

\<p align="center">   Built as a full-stack learning project with MERN technologies and AI-assisted development. \</p>
