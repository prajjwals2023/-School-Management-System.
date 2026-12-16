# School Management System

A full-stack **School Management System** built using **Spring Boot, React.js, and MySQL**. This application helps schools manage students, teachers, classrooms, attendance, and fee records through a centralized dashboard.

## 🚀 Features

- **Dashboard** – Overview of school management activities.
- **Student Management** – Add, view, and manage student records.
- **Teacher Management** – Manage teacher information.
- **Classroom Management** – Organize and manage classrooms.
- **Attendance Management** – Track and manage student attendance.
- **Fee Management** – Maintain and monitor student fee records.
- **Authentication** – Secure login with JWT-based authentication.

## 🛠️ Technologies Used

### Backend
- Java
- Spring Boot
- Spring Security
- Spring Data JPA
- Hibernate
- MySQL
- JWT Authentication
- Maven

### Frontend
- React.js
- Vite
- JavaScript
- HTML5
- CSS3
- Axios

### Database
- MySQL

## 📁 Project Structure

```text
school-management/
├── src/
│   ├── main/
│   │   ├── java/
│   │   └── resources/
│   └── test/
├── school-management-frontend/
│   ├── public/
│   └── src/
├── pom.xml
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/prajjwals2023/-School-Management-System.git
cd -School-Management-System
```

### 2. Configure MySQL

Create a MySQL database and configure the database URL, username, and password in:

`src/main/resources/application.properties`

### 3. Run the Backend

```bash
./mvnw spring-boot:run
```

Backend runs on:

`http://localhost:8080`

### 4. Run the Frontend

Open a new terminal:

```bash
cd school-management-frontend
npm install
npm run dev
```

Frontend runs on:

`http://localhost:5173`

## 🔐 Authentication

The application uses JWT-based authentication to secure API endpoints.

## 👨‍💻 Author

**Prajjwal Singh**

GitHub: [prajjwals2023](https://github.com/prajjwals2023)

## 📄 License

This project is created for educational and portfolio purposes.
