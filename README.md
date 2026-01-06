# 💪 Fitness Tracker Application

A full-stack MERN (MongoDB, Express.js, React, Node.js) application for tracking daily workout activities. Users can log workout sessions, view their complete workout history, and update their progress.

![Fitness Tracker](https://img.shields.io/badge/MERN-Stack-green) ![Node.js](https://img.shields.io/badge/Node.js-18+-brightgreen) ![React](https://img.shields.io/badge/React-18+-blue) ![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-green)

## 📋 Table of Contents

- [Features](#-features)
- [Project Structure](#-project-structure)
- [Prerequisites](#-prerequisites)
- [Installation](#-installation)
- [Running the Application](#-running-the-application)
- [API Endpoints](#-api-endpoints)
- [Technologies Used](#-technologies-used)
- [Screenshots](#-screenshots)

## ✨ Features

- **Log Workouts**: Record exercise name, duration, calories burned, and date
- **View History**: See all your workout records in a beautiful card layout
- **Update Progress**: Edit existing workout entries
- **Delete Records**: Remove workouts you no longer need
- **Real-time Updates**: UI updates instantly without page refresh
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- **Form Validation**: Client-side validation for all input fields
- **Error Handling**: Comprehensive error messages for better UX
- **Statistics Dashboard**: View total workouts, minutes, and calories

## 📁 Project Structure

```
233606_Full_Stack_Lab_Final/
├── backend/
│   ├── models/
│   │   └── Workout.js          # Mongoose schema for workouts
│   ├── routes/
│   │   └── workoutRoutes.js    # Express routes for API endpoints
│   ├── server.js               # Express server configuration
│   └── package.json            # Backend dependencies
│
├── frontend/
│   ├── public/
│   │   └── fitness-icon.svg    # App favicon
│   ├── src/
│   │   ├── components/
│   │   │   ├── WorkoutForm/    # Form component for adding/editing workouts
│   │   │   │   ├── WorkoutForm.jsx
│   │   │   │   ├── WorkoutForm.css
│   │   │   │   └── index.js
│   │   │   └── WorkoutList/    # List component for displaying workouts
│   │   │       ├── WorkoutList.jsx
│   │   │       ├── WorkoutList.css
│   │   │       └── index.js
│   │   ├── services/
│   │   │   └── api.js          # API service for HTTP requests
│   │   ├── App.jsx             # Main application component
│   │   ├── App.css             # App-specific styles
│   │   ├── index.css           # Global styles
│   │   └── main.jsx            # React entry point
│   ├── index.html              # HTML template
│   ├── vite.config.js          # Vite configuration
│   └── package.json            # Frontend dependencies
│
├── .gitignore                  # Git ignore file
└── README.md                   # Project documentation
```

## 📋 Prerequisites

Before running this application, make sure you have the following installed:

- **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
- **npm** (v9 or higher) - Comes with Node.js
- **Git** - [Download](https://git-scm.com/)
- **MongoDB Atlas Account** - For database (already configured)

## 🚀 Installation

### Step 1: Clone the Repository

```bash
git clone <repository-url>
cd 233606_Full_Stack_Lab_Final
```

### Step 2: Install Backend Dependencies

```bash
cd backend
npm install
```

This will install:
- `express` - Web framework for Node.js
- `mongoose` - MongoDB object modeling
- `cors` - Cross-Origin Resource Sharing middleware
- `nodemon` (dev) - Auto-restart server on changes

### Step 3: Install Frontend Dependencies

```bash
cd ../frontend
npm install
```

This will install:
- `react` - UI library
- `react-dom` - React DOM rendering
- `axios` - HTTP client for API calls
- `vite` (dev) - Fast build tool and dev server

## ▶️ Running the Application

### Option 1: Run Both Servers Separately

#### Start the Backend Server

```bash
cd backend
npm start
```

Or for development with auto-reload:

```bash
npm run dev
```

The backend server will start on **http://localhost:5000**

#### Start the Frontend Development Server

Open a new terminal:

```bash
cd frontend
npm run dev
```

The frontend will start on **http://localhost:3000**

### Option 2: Quick Start Commands

From the root directory:

```bash
# Terminal 1 - Backend
cd backend && npm install && npm start

# Terminal 2 - Frontend
cd frontend && npm install && npm run dev
```

## 🌐 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/workouts` | Retrieve all workout records |
| `GET` | `/api/workouts/:id` | Retrieve a single workout by ID |
| `POST` | `/api/workouts` | Create a new workout |
| `PUT` | `/api/workouts/:id` | Update a workout by ID |
| `DELETE` | `/api/workouts/:id` | Delete a workout by ID |

### Example Request Body (POST/PUT)

```json
{
    "exerciseName": "Running",
    "duration": 30,
    "calories": 300,
    "date": "2026-01-06"
}
```

### Example Response

```json
{
    "success": true,
    "message": "Workout logged successfully",
    "data": {
        "_id": "507f1f77bcf86cd799439011",
        "exerciseName": "Running",
        "duration": 30,
        "calories": 300,
        "date": "2026-01-06T00:00:00.000Z",
        "createdAt": "2026-01-06T10:30:00.000Z",
        "updatedAt": "2026-01-06T10:30:00.000Z"
    }
}
```

## 🛠️ Technologies Used

### Frontend
- **React 18** - UI library with hooks (useState, useEffect)
- **Vite** - Next-generation frontend build tool
- **Axios** - Promise-based HTTP client
- **CSS3** - Modern styling with Flexbox and Grid

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **Mongoose** - MongoDB object data modeling
- **CORS** - Cross-origin resource sharing

### Database
- **MongoDB Atlas** - Cloud-hosted MongoDB database

## 🎨 Screenshots

### Desktop View
- Clean two-column layout with form on the left and workout history on the right
- Statistics dashboard showing total workouts, minutes, and calories

### Mobile View
- Responsive single-column layout
- Touch-friendly buttons and inputs
- Collapsible workout cards

## 🔒 Error Handling

The application implements comprehensive error handling:

### Backend
- Try-catch blocks in all API routes
- Mongoose validation error handling
- Custom error messages for different HTTP status codes
- Global error handler middleware

### Frontend
- API error handling with user-friendly messages
- Form validation with inline error messages
- Loading states during API calls
- Auto-dismissing success/error notifications

## 📝 Code Comments

The codebase includes detailed comments explaining:
- Component structure and purpose
- Function descriptions and parameters
- State management logic
- API integration patterns
- Error handling strategies

## 👤 Author

**Student ID**: 233606

## 📄 License

This project is created for educational purposes as part of a Full Stack Lab Final.

---

**Happy Tracking! 💪🏃‍♂️🏋️**

