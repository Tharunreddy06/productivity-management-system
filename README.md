# Real-Time Productivity Management System (Mini SaaS)

A full-stack MERN productivity management application built using React, Redux, Node.js, Express, MongoDB, and Socket.io.

The application allows users to:
- Manage tasks
- Track productivity
- Analyze progress
- Receive real-time updates without refreshing the page

# Features

## Authentication System
- User Registration
- User Login
- JWT Authentication
- Protected Routes
- Persistent Login using Local Storage

---

## Task Management
Users can:
- Create Tasks
- View Tasks
- Update Task Status
- Delete Tasks
- Track Deadlines
- Organize Tasks by Category


## Dashboard Features
- Search Tasks
- Filter by Status
- Filter by Category
- Task Analytics
- Total Tasks Count
- Pending Tasks Count
- Completed Tasks Count
- In Progress Tasks Count


## Real-Time Features
Implemented using Socket.io

- Real-time task creation
- Real-time task updates
- Real-time task deletion
- Multi-tab synchronization
- No manual page refresh required


# Tech Stack

## Frontend
- React.js
- Redux Toolkit
- React Router DOM
- Axios
- Tailwind CSS
- Socket.io Client


## Backend
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JWT Authentication
- Socket.io



# Project Structure

productivity-management-system/

│

├── frontend/

│ ├── public/

│ ├── src/

│ │ ├── components/

│ │ ├── pages/

│ │ ├── redux/

│ │ ├── services/

│ │ ├── App.js

│ │ ├── index.js

│ │ └── index.css

│ │

│ └── package.json

│

├── backend/

│ ├── config/

│ ├── controllers/

│ ├── middleware/

│ ├── models/

│ ├── routes/

│ ├── socket/

│ ├── .env

│ ├── server.js

│ └── package.json

│

└── README.md

---

# Installation & Setup
**Backend Setup**
cd backend
npm install
Create .env
MONGO_URI=YOUR_MONGODB_ATLAS_URI

JWT_SECRET=mysecretkey
**Run Backend Server**
npm run dev
Backend runs on:
http://localhost:5000

**Frontend Setup**
cd frontend
npm install
npm start

Frontend runs on:
http://localhost:3000


Author

Thurupu Tharun

Full Stack Developer | MERN Stack Developer | Machine Learning Enthusiast
