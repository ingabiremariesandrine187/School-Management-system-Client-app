# School Client Backend API

Backend API for School Management System - Client Application (Parents/Students)

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (running locally or MongoDB Atlas)

### Installation

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file:
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/school_management
JWT_SECRET=your_secret_key_here
```

3. Start the server:
```bash
npm start
```

## API Endpoints

### Authentication

#### Register
- **POST** `/api/auth/register`
- **Body**:
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "student",
  "deviceId": "device123"
}
```

#### Login
- **POST** `/api/auth/login`
- **Body**:
```json
{
  "email": "john@example.com",
  "password": "password123",
  "deviceId": "device123"
}
```
- **Response**: `{ "token": "jwt_token" }`

### Fee Management (Requires Authentication)

#### Deposit
- **POST** `/api/fees/deposit`
- **Headers**: `Authorization: Bearer <token>`
- **Body**:
```json
{
  "amount": 5000,
  "description": "School fees payment"
}
```

#### Withdraw (Refund Request)
- **POST** `/api/fees/withdraw`
- **Headers**: `Authorization: Bearer <token>`
- **Body**:
```json
{
  "amount": 1000,
  "description": "Refund request"
}
```

#### Get Balance
- **GET** `/api/fees/balance`
- **Headers**: `Authorization: Bearer <token>`

#### Get Transaction History
- **GET** `/api/fees/transactions`
- **Headers**: `Authorization: Bearer <token>`

### Academic Records (Requires Authentication)

#### Get Grades
- **GET** `/api/academic/grades`
- **Headers**: `Authorization: Bearer <token>`
- **Query** (for parents): `?childId=student_id`

#### Get Attendance
- **GET** `/api/academic/attendance`
- **Headers**: `Authorization: Bearer <token>`
- **Query** (for parents): `?childId=student_id`

#### Get Timetable
- **GET** `/api/academic/timetable`
- **Headers**: `Authorization: Bearer <token>`
- **Query** (for parents): `?childId=student_id`

## Security Features

- JWT authentication
- Password hashing with bcrypt
- Device verification
- Rate limiting
- Helmet security headers
- Input validation and sanitization
- Role-based access control

## Project Structure

```
/src
  /routes       - API route definitions
  /controllers  - Business logic
  /models       - Database schemas
  /middlewares  - Authentication, validation
  /dtos         - Data transformation objects
  /config       - Database configuration
  /utils        - Helper utilities
  server.js     - Application entry point
```
