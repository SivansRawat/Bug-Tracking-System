# Bug Tracking System - Backend

A RESTful API built with Node.js, Express.js, and MongoDB for managing bug reports.

## Installation

1. Install dependencies: `npm install`
2. Create `.env` file with MongoDB URI and JWT secret
3. Start server: `npm run dev`

## API Endpoints

- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login user
- `GET /api/bugs` - Get bugs (role-based)
- `POST /api/bugs` - Create bug
- `PUT /api/bugs/:id` - Update bug
- `DELETE /api/bugs/:id` - Delete bug (admin only)

## Environment Variables

```
MONGODB_URI=mongodb://localhost:27017/bugtracking
JWT_SECRET=your_secret_key
PORT=5000
```

## 🤖 AI Usage  

AI was used in a limited, supportive role to boost productivity.  
It assisted with:  
- Generating boilerplate and code scaffolding  
- Reviewing API endpoint patterns and validation approaches  
- Cross-checking security best practices  
- Suggesting improvements for database schema efficiency  

All core features, architecture, and implementation were done manually.
