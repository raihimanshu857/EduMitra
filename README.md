# Edumitra - Personalized EdTech Platform

A full MERN stack EdTech platform with AI-personalized learning paths, adaptive content, and real-time progress tracking.

## Features

- **Authentication**: Sign up (Student/Instructor), Login, OTP verification, Forgot/Reset password
- **Personalized Learning**: AI-driven learning paths for each student
- **Adaptive Content**: Dynamic difficulty based on student performance
- **Real-Time Progress**: Feedback and progress tracking dashboards
- **Student Dashboard**: Enrolled courses, cart, profile settings
- **Instructor Dashboard**: Course creation (3-step wizard), course management, analytics
- **Course Catalog**: Browse, filter, and purchase courses
- **Video Learning**: Course viewer with video player

## Tech Stack

- **Frontend**: React 18, Redux Toolkit, React Router v6, Tailwind CSS
- **Backend**: Node.js, Express, MongoDB (connect your own)
- **State Management**: Redux Toolkit + localStorage persistence

## Getting Started

```bash
npm install
npm start
```

## Environment Variables

Create `.env`:
```
REACT_APP_BASE_URL=http://localhost:4000/api/v1
```

## Color Theme

- Primary: `#FF1F6A` (Edumitra Pink)
- Dark background: `#000814`
- Card background: `#161D29`
- Accent: `#FFD60A` (Yellow)
