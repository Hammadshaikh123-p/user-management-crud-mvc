# User Management System

A full-stack CRUD application built using Node.js,
Express.js, MySQL and EJS following MVC architecture.

## Features

- Create, Read, Update and Delete Users
- RESTful JSON API
- EJS Frontend Dashboard
- Active and Inactive User Status
- Automatic Created and Updated Timestamps
- Password Hashing using bcryptjs
- Input Validation using Express Validator
- Error Handling
- Responsive User Interface
- MVC Architecture

## Technologies Used

- Node.js
- Express.js
- MySQL
- EJS
- HTML5
- CSS3
- JavaScript
- Express Validator
- bcryptjs
- Method Override
- Postman

## Installation

1. Clone the repository.
2. Open the project folder.
3. Install dependencies:

   npm install

4. Start MySQL using XAMPP.
5. Create a database named crud_db.
6. Import the crud_db.sql file using phpMyAdmin.
7. Configure database credentials in config/db.js.
8. Start the server:

   node index.js

## Application URLs

Frontend:
http://localhost:3000/users

REST API:
http://localhost:3000/api/users

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/users | Get all users |
| GET | /api/users/:id | Get single user |
| POST | /api/users | Create user |
| PUT | /api/users/:id | Update user |
| DELETE | /api/users/:id | Delete user |

## Database Fields

- id
- name
- email
- password
- status
- createdAt
- updatedAt

## Project Structure

- config/ - Database configuration
- controllers/ - Application logic
- models/ - Database queries
- routes/ - API and frontend routes
- validators/ - Input validation
- views/ - EJS templates
- public/ - CSS styling
- index.js - Main server file
- crud_db.sql - Database structure

## Developed By

Muhammad Hammad Sheikh

Academic CRUD Assignment