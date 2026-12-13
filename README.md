# 🎓 Full Stack Student Management System

A Full Stack Student Management System developed using **React.js, Node.js, Express.js, and MySQL**. This application allows users to manage student records through an interactive dashboard with complete CRUD operations.

## 📌 Project Overview

The Student Management System provides a simple and user-friendly interface to manage student information. It connects a React frontend to a Node.js and Express backend, with MySQL used to store student records.

## 🚀 Technologies Used

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3
- Vite

### Backend
- Node.js
- Express.js
- REST API
- MySQL2
- CORS
- Dotenv

### Database
- MySQL

### Development Tools
- Visual Studio Code
- MySQL Workbench
- Postman
- Git and GitHub

## ✨ Features

- **Dashboard:** Displays the total number of students.
- **Add Student:** Register new students with name, email, age, and course.
- **View Students:** Retrieve and display student records from MySQL.
- **Edit Student:** Update existing student information.
- **Delete Student:** Remove student records from the database.
- **Search Students:** Search student records using name or email.
- **Database Integration:** Store and retrieve records using MySQL.
- **REST API:** Communicate between the frontend and backend.

## 📂 Project Structure

```text
Full-Stack-Student-Management-System/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── package.json
│   └── index.html
│
├── server/
│   ├── config/
│   │   └── db.js
│   │
│   ├── controllers/
│   │   └── studentController.js
│   │
│   ├── routes/
│   │   └── studentRoutes.js
│   │
│   ├── .env
│   ├── .gitignore
│   ├── package.json
│   └── server.js
│
├── .gitignore
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/DurgaDeviVelmurugan2007/Full_Stack_Student_Management_System.git
```

Navigate into the project directory:

```bash
cd Full_Stack_Student_Management_System
```

### 2. Configure the MySQL Database

Open MySQL Workbench and execute:

```sql
CREATE DATABASE student_management;

USE student_management;

CREATE TABLE students (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    age INT,
    course VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### 3. Configure the Backend

Navigate to the server folder:

```bash
cd server
```

Install backend dependencies:

```bash
npm install
```

Create a `.env` file inside the `server` folder:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=student_management
PORT=3000
```

Replace `your_mysql_password` with your own MySQL password.

**Note:** Never upload your `.env` file or database credentials to GitHub.

### 4. Start the Backend Server

From the `server` folder, execute:

```bash
npm run dev
```

The backend server runs at:

```text
http://localhost:3000
```

### 5. Configure the Frontend

Open a second terminal and navigate to the client folder:

```bash
cd client
```

Install frontend dependencies:

```bash
npm install
```

Start the React development server:

```bash
npm run dev
```

The frontend application runs at:

```text
http://localhost:5173
```

## 🔗 API Endpoints

Base URL:

```text
http://localhost:3000/api/students
```

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/students` | Retrieve all students |
| POST | `/api/students` | Add a new student |
| PUT | `/api/students/:id` | Update student details |
| DELETE | `/api/students/:id` | Delete a student |

## 🗄️ Database Schema

**Database:** `student_management`

**Table:** `students`

| Column | Data Type | Description |
|---|---|---|
| id | INT | Primary key, auto increment |
| name | VARCHAR(100) | Student name |
| email | VARCHAR(100) | Unique email address |
| age | INT | Student age |
| course | VARCHAR(100) | Course name |
| created_at | TIMESTAMP | Record creation time |

## 🧪 Testing

The application was tested using:

- Browser testing for the React frontend.
- API testing for student CRUD operations.
- MySQL Workbench to verify database records.
- Integration testing between React, Express, and MySQL.

## 🔐 Security

- Database credentials are maintained in environment variables.
- `.env` files are excluded from GitHub using `.gitignore`.
- `node_modules` directories are excluded from version control.

## 👩‍💻 Author

**Durga Devi Velmurugan**

## 📌 Repository

[Full Stack Student Management System – Week 4](https://github.com/DurgaDeviVelmurugan2007/Full_Stack_Student_Management_System)

## 🎯 Project Outcome

Successfully developed a full-stack Student Management System with React.js, Node.js, Express.js, and MySQL, implementing complete CRUD operations and database integration through REST APIs.
