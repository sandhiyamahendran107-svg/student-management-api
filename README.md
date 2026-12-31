Student Management REST API

Project Overview

The Student Management REST API is a backend application developed using Node.js, Express.js and MySQL. It helps manage student records through RESTful API endpoints.

Technologies Used

- Node.js
- Express.js
- MySQL
- JavaScript
- Postman

Features

- Register a new student
- Retrieve all students
- Retrieve student details by ID
- Update student information
- Delete student records

API Endpoints

Method| Endpoint| Description
POST| "/api/students/register"| Register student
GET| "/api/students"| Get all students
GET| "/api/students/:id"| Get student by ID
PUT| "/api/students/:id"| Update student
DELETE| "/api/students/:id"| Delete student

How to Run

1. Clone the repository.
2. Run "npm install".
3. Configure your MySQL database in ".env".
4. Run "npx nodemon server.js".
5. Test the API using Postman.

Author

Sandhiya Mahendran

Project Type

Backend Development – Student Management System
