# Bug Reporting & Tracking System

A full-stack web application for reporting and managing software bugs with role-based access control, built as part of a Full-Stack Developer internship assignment.

## 🚀 Live Demo

**Deployment Link**: [Will be updated after deployment]

## 📋 Project Overview

This Bug Tracking System allows users to report bugs, track their status, and manage them through an intuitive dashboard. The system supports two user roles: **Reporter** and **Admin**, each with specific permissions and capabilities.

## ✨ Features

### Core Requirements ✅
- ✅ Bug reporting form with Title, Description, Severity, and Status
- ✅ Database with users and bugs collections
- ✅ Bug dashboard for logged-in users
- ✅ Search and filter functionality (status, severity, title search)
- ✅ Role-based access control (Reporter/Admin)
- ✅ Full deployment ready
- ✅ AI usage documentation

### Additional Features
- 📊 Real-time statistics dashboard
- 🔐 JWT-based authentication
- 📱 Responsive design for all devices
- 🔄 Status workflow management
- 📧 Input validation and error handling
- 🎨 Modern UI with Tailwind CSS

## 🛠️ Technology Stack

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT (JSON Web Tokens)
- **Validation**: express-validator
- **Security**: bcryptjs, CORS

### Frontend  
- **Framework**: React 18
- **Routing**: React Router v6
- **Styling**: Tailwind CSS
- **HTTP Client**: Axios
- **Notifications**: React Toastify
- **State Management**: React Context API

## 📊 Database Schema

### Users Collection
```javascript
{
  _id: ObjectId,
  username: String (unique, required),
  email: String (unique, required),  
  password: String (hashed),
  role: String (enum: ['reporter', 'admin']),
  createdAt: Date,
  updatedAt: Date
}
```

### Bugs Collection
```javascript
{
  _id: ObjectId,
  title: String (required, max: 200),
  description: String (required, max: 2000),
  severity: String (enum: ['Low', 'Medium', 'High']),
  status: String (enum: ['Open', 'In Progress', 'Closed']),
  reporter: ObjectId (ref: User),
  assignedTo: ObjectId (ref: User),
  createdAt: Date,
  updatedAt: Date
}
```

## 🗂️ Project Structure

```
bug-tracking-system/
├── backend/                 # Node.js API Server
│   ├── controllers/        # Route handlers
│   ├── models/            # Database models
│   ├── routes/            # API routes
│   ├── middleware/        # Custom middleware
│   ├── config/           # Configuration files
│   ├── server.js         # Main server file
│   ├── package.json      # Backend dependencies
│   └── README.md         # Backend documentation
├── frontend/              # React Application
│   ├── public/           # Static files
│   ├── src/
│   │   ├── components/   # Reusable components
│   │   ├── pages/       # Page components
│   │   ├── context/     # React context
│   │   ├── services/    # API services
│   │   └── utils/       # Utility functions
│   ├── package.json     # Frontend dependencies
│   └── README.md        # Frontend documentation
└── README.md            # This file
```

## 🚀 Installation & Setup

### Prerequisites
- Node.js (v16+ recommended)
- MongoDB (local installation or MongoDB Atlas)
- Git

### 1. Clone Repository
```bash
git clone <repository-url>
cd bug-tracking-system
```

### 2. Backend Setup
```bash
cd backend
npm install

# Create .env file
cp .env.example .env
# Update .env with your MongoDB URI and JWT secret

# Start development server
npm run dev
```

### 3. Frontend Setup
```bash
cd frontend
npm install

# Create .env file  
cp .env.example .env
# Update .env with your API URL

# Start development server
npm start
```

### 4. Database Setup
- Install MongoDB locally or create MongoDB Atlas account
- Update `MONGODB_URI` in backend/.env
- Database collections will be created automatically

## 📱 User Roles & Permissions

### Reporter Role
- ✅ Create new bug reports
- ✅ View and edit only their own bugs
- ✅ Update bug status (Open → In Progress → Closed)
- ✅ Access personal dashboard statistics
- ❌ Cannot view other users' bugs
- ❌ Cannot delete bugs

### Admin Role
- ✅ View all bugs in the system
- ✅ Edit any bug report
- ✅ Delete bugs
- ✅ Access system-wide statistics
- ✅ Manage bug assignments
- ✅ Full administrative access

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user

### Bug Management
- `GET /api/bugs` - Get bugs (filtered by role)
- `POST /api/bugs` - Create new bug
- `GET /api/bugs/:id` - Get specific bug
- `PUT /api/bugs/:id` - Update bug
- `DELETE /api/bugs/:id` - Delete bug (admin only)
- `GET /api/bugs/stats` - Get bug statistics

## 🚀 Deployment

### Backend Deployment (Render/Railway)
1. Connect GitHub repository
2. Set environment variables:
   ```
   MONGODB_URI=mongodb+srv://...
   JWT_SECRET=your_production_secret
   NODE_ENV=production
   CLIENT_URL=your_frontend_url
   ```
3. Deploy with automatic builds

### Frontend Deployment (Vercel/Netlify)
1. Build the project: `npm run build`
2. Deploy build folder
3. Configure environment variables:
   ```
   REACT_APP_API_URL=your_backend_url/api
   ```
4. Configure SPA redirects

### Database (MongoDB Atlas)
1. Create MongoDB Atlas cluster
2. Configure network access and database user
3. Update connection string in backend environment


## 🤖 AI Usage Documentation  

### 🤖 Where AI Was Used  
- **Project Setup**: Assisted with boilerplate for React and Express.js to speed up initial configuration.  
- **Authentication Flow**: Provided reference patterns for JWT middleware and role-based access (Reporter/Admin).  
- **Form Validation**: Suggested reusable validation logic for efficiency.  
- **Database Tuning**: Recommended potential indexing and schema improvements.  

### 💡 Why AI Was Used  
- To reduce time spent on repetitive setup tasks.  
- To validate existing authentication and authorization approaches.  
- To explore options for improving database performance.  
- To enhance overall productivity without replacing core development effort.  


### What I Learned  
- How to design role-based permissions (Reporter vs Admin).  
- Best practices for JWT authentication and middleware structuring.  
- Techniques for improving MongoDB schema design and query performance.  
- The importance of using AI selectively for guidance, while handling core logic independently.  


### What Was Learned
1. **Full-Stack Architecture**: Understanding how to structure and connect frontend and backend applications
2. **Authentication Systems**: Implementation of JWT-based authentication with role-based access control
3. **Database Design**: MongoDB schema design and optimization for performance
4. **Modern React**: Usage of React hooks, context API, and modern development patterns
5. **API Design**: RESTful API design principles and proper error handling
6. **Deployment**: Full-stack application deployment strategies and environment configuration
7. **Security**: Implementation of security best practices in web applications

## 🧪 Testing

### Backend Testing
- API endpoints testing with Postman
- Authentication flow testing
- Role-based access testing
- Database operations testing

### Frontend Testing
- Component functionality testing
- User flow testing
- Responsive design testing
- Cross-browser compatibility

## 📞 Support

For any issues or questions:
1. Check the individual README files in backend/ and frontend/ folders
2. Review the API documentation
3. Check deployment logs for errors
4. Verify environment variable configuration

## 📄 License

This project is created for educational purposes as part of a Full-Stack Developer internship assignment.

---

**Note**: This project demonstrates modern full-stack development practices with proper security, scalability, and user experience considerations.
