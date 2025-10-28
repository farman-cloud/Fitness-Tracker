# 🏋️ Health & Fitness Tracker

A full-stack health and fitness tracking web application built using **React** (frontend) and **Spring Boot** (backend). The goal of the app is to help users track their fitness activities, monitor progress, and maintain a healthy lifestyle.

---

## 🚀 Key Features & Status

This project is under active development.

**Backend:**
- [x] **User Registration:** Secure API endpoint with validation and duplicate email checks.
- [x] **User Authentication:** Secure login endpoint using Spring Security and JWT token generation.
- [x] **JWT Validation:** Middleware filter to protect routes and validate tokens.
- [x] **Workout CRUD:** Full API endpoints (Create, Read All, Read One, Update, Delete) for managing workout sessions and associated exercises, with user ownership enforcement.
- [x] **User Profile Management:** API endpoints (Get, Update) for user details including optional age/weight/height and calculated BMI. Username conflict checks included.
- [x] **Error Handling:** Global exception handler for consistent JSON error responses (400, 403, 404, 409, 500).
- [x] **CORS Configuration:** Allows requests from the frontend origin.

**Frontend:**
- [x] **Project Setup:** Vite + React project initialized with Tailwind CSS.
- [x] **Basic Layout:** Reusable `MainLayout`, `Navbar`, and `Footer` components created.
- [x] **Routing:** Client-side routing set up using `react-router-dom` (`AppRoutes`).
- [x] **Authentication UI:** Functional `Register` and `Login` components connected to backend API endpoints.
- [x] **User Feedback:** `react-hot-toast` integrated for displaying success/error messages.
- [x] **Token Storage:** JWT stored in `localStorage` upon successful login.
- [ ] **State Management:** Implement global state for user authentication status.
- [ ] **Protected Routes:** Restrict access to certain pages based on login status.
- [ ] **Workout Pages:** UI for creating, viewing, updating, deleting workouts.
- [ ] **Profile Page:** UI for viewing and updating user profile information.

---

## 🔧 Tech Stack

| Area       | Technologies                                                                          |
| :--------- | :------------------------------------------------------------------------------------ |
| **Frontend** | React.js, Vite, Tailwind CSS, Axios, React Router DOM, React Hot Toast                |
| **Backend** | Java 21, Spring Boot, Spring Security, Spring Data JPA, Hibernate, JWT (jjwt), Maven |
| **Database** | MySQL                                                                                 |
| **Dev Tools**| Git, GitHub, Postman, IntelliJ IDEA, VS Code                                          |

---

## 🏗️ Getting Started

To run this project locally, you'll need to set up both the backend and frontend services.

### **Backend Setup**

1.  Clone the repository: `git clone https://github.com/farman-cloud/Fitness-Tracker.git`
2.  Navigate to the backend directory: `cd Fitness-Tracker/backend`
3.  Go to `src/main/resources`.
4.  Duplicate the `application.properties.example` file and rename the copy to `application.properties`.
5.  Open the new `application.properties` file and fill in your local MySQL database `username` and `password`. (Ensure the `jwt.secret` is also present).
6.  Run the Spring Boot application using your IDE or via Maven (`mvn spring-boot:run`). The server will start on `http://localhost:8080`.

### **Frontend Setup**

1.  Navigate to the frontend directory: `cd Fitness-Tracker/frontend`
2.  Install the necessary packages: `npm install`
3.  Start the development server: `npm run dev`
4.  The application will be available at `http://localhost:5173`.

---

## 🗺️ Development Roadmap

Development priorities:

1.  Backend API Setup (**Mostly Complete**)
2.  Database Integration (**Complete**)
3.  Frontend Authentication UI (**In Progress**)
4.  Frontend State Management & Protected Routes
5.  Frontend Workout & Profile UI/UX Development
6.  API Integration (Connecting Frontend features to Backend)
7.  Testing and Deployment

---

## 👨‍💻 Active Contributors

| Name        | Role                       |
| :---------- | :------------------------- |
| **Farman Ali**| Full Stack Developer |
| **Asif Ali** | Full Stack developer |
| **Ayush Singh**| Full Stack Developer |

---

> 🛠️ *This README will be updated regularly as the project progresses.*