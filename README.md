# Student Management System

A backend-focused Student Management System built using Node.js, Express.js, MongoDB Atlas, and JWT authentication.

## Features

- Admin registration and login
- JWT-based authentication and protected routes
- Add, view, update, and delete student records
- Mark and retrieve student attendance
- Calculate attendance percentage
- Add and update student marks
- Retrieve student marks and calculate results
- Input validation and error handling
- Interactive API documentation using Swagger UI

## Tech Stack

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JWT (JSON Web Token)
- bcryptjs
- Swagger UI
- Postman

## Project Structure

```text
student-management-system/
├── config/
│   └── db.js
├── controllers/
│   ├── authController.js
│   ├── studentController.js
│   ├── attendanceController.js
│   └── marksController.js
├── middleware/
│   └── authMiddleware.js
├── models/
│   ├── Admin.js
│   ├── Student.js
│   ├── Attendance.js
│   └── Marks.js
├── routes/
│   ├── authRoutes.js
│   ├── studentRoutes.js
│   ├── attendanceRoutes.js
│   └── marksRoutes.js
├── .env
├── .gitignore
├── package.json
├── server.js
└── swagger.js
```

## Installation and Setup

1. Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

2. Navigate into the project directory:

```bash
cd student-management-system
```

3. Install dependencies:

```bash
npm install
```

4. Create a `.env` file in the root directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

5. Start the development server:

```bash
npm run dev
```

## API Documentation

Once the server is running, open:

`http://localhost:5000/api-docs`

Swagger UI provides interactive documentation for all available API endpoints.

## Authentication

Protected endpoints require a JWT Bearer token.

First, log in through:

`POST /api/auth/login`

Then use the returned token in the Authorization header:

```text
Authorization: Bearer YOUR_TOKEN
```

## Main API Modules

| Module | Functionality |
|---|---|
| Authentication | Admin registration and login |
| Students | Student CRUD operations |
| Attendance | Mark and retrieve attendance |
| Marks | Manage marks and calculate results |

## Database

MongoDB Atlas is used to store admin accounts, student details, attendance records, and marks.

## Author

Developed as a backend development project using Node.js, Express.js, and MongoDB.