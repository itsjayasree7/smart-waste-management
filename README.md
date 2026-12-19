# Smart Waste Management System (MERN Stack)

A full-stack web application that allows citizens to report uncollected garbage in their area and enables municipality administrators to track, filter, and update waste collection requests.

## Live Demo
- **Frontend:** [https://smart-waste-frontend-7h65.onrender.com](https://smart-waste-frontend-7h65.onrender.com)
- **Backend API:** [https://smart-waste-backend-jv4y.onrender.com](https://smart-waste-backend-jv4y.onrender.com)

*(Note: Hosted on Render's free tier—the initial request may take 30–50 seconds while the server wakes up.)*

## Features

### Citizen (User)
- Register, Login, and Logout (JWT Authentication)
- Submit garbage reports with Area, Landmark, Waste Type, and Description
- View all personal reports with live status badges
- Edit or delete reports while their status is `Reported`

### Municipality Admin
- View all waste reports across all users
- View summary counts by status (`Reported`, `In Progress`, `Collected`)
- Filter reports by status
- Update report status (`Reported` → `In Progress` → `Collected`)
- Delete any report

## Technologies Used
- **Frontend:** React (Vite), React Router DOM, Fetch API, CSS
- **Backend:** Node.js, Express.js, Mongoose, JWT, bcryptjs
- **Database:** MongoDB Atlas
- **Deployment:** Render (Web Service & Static Site)

## Setup Steps

1. Clone the repository:
   ```bash
   git clone [https://github.com/itsjayasree7/smart-waste-management.git](https://github.com/itsjayasree7/smart-waste-management.git)
   cd smart-waste-management
   ```
2. Install backend dependencies and start the server:
   ```bash
   cd server
   npm install
   npm run dev
   ```
3. Install frontend dependencies and start the client:
   ```bash
   cd ../client
   npm install
   npm run dev
   ```

## Environment Variables

### Backend (`server/.env`)
- `PORT`
- `MONGO_URI`
- `JWT_SECRET`

### Frontend (`client/.env`)
- `VITE_API_URL`

## API Endpoints

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| POST | `/api/auth/register` | Public | Register a new user or admin |
| POST | `/api/auth/login` | Public | Login and receive JWT |
| POST | `/api/reports` | User | Create a new waste report |
| GET | `/api/reports/my` | User | Get logged-in user's reports |
| PUT | `/api/reports/:id` | User | Edit own report (only if `Reported`) |
| GET | `/api/reports` | Admin | View all reports (optional `?status=`) |
| PATCH | `/api/reports/:id/status` | Admin | Update report status |
| DELETE | `/api/reports/:id` | User / Admin | Delete report |

## Test Logins
- **User:** `user@test.com` / `123456`
- **Admin:** `admin@test.com` / `123456`
