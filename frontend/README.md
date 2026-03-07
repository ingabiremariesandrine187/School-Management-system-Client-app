# School Management System - Client Frontend

Modern React application for students and parents to manage school activities.

## Features

- 🔐 User Authentication (Register/Login)
- 💰 Fee Management (Deposit/Withdraw)
- 📊 View Grades
- 📅 View Attendance
- 🕐 View Timetable
- 📱 Responsive Design
- 🎨 Modern UI with Tailwind CSS

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- Backend API running on http://localhost:5000

### Installation

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file:
```
VITE_API_URL=http://localhost:5000/api
```

3. Start development server:
```bash
npm run dev
```

4. Open browser at `http://localhost:5173`

## Test Credentials

```
Email: student@test.com
Password: 123456
Device ID: device123
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## Project Structure

```
/src
  /components    - Reusable UI components
  /pages         - Page components (Login, Register, Dashboard)
  /context       - React Context (Auth)
  /services      - API services
  /utils         - Utility functions
```

## Technologies Used

- React 18
- React Router DOM
- Axios
- Tailwind CSS
- Vite

## API Integration

The frontend connects to the backend API at `http://localhost:5000/api` with the following endpoints:

- POST `/auth/register` - User registration
- POST `/auth/login` - User login
- GET `/fees/balance` - Get fee balance
- POST `/fees/deposit` - Deposit fees
- POST `/fees/withdraw` - Request refund
- GET `/fees/transactions` - Get transaction history
- GET `/academic/grades` - Get grades
- GET `/academic/attendance` - Get attendance
- GET `/academic/timetable` - Get timetable
