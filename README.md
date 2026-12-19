# Smart Waste Management System (MERN Stack)

A full-stack web application that allows citizens to report uncollected garbage in their area and enables municipality administrators to track, filter, and update waste collection requests.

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

## Setup Steps

1. Clone the repository:
   ```bash
   git clone [https://github.com/itsjayasree7/smart-waste-management.git](https://github.com/itsjayasree7/smart-waste-management.git)
   cd smart-waste-management
