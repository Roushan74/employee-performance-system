# AI-Based Employee Performance Analytics & Recommendation System

## 1. Project Overview
This is a production-ready Full Stack MERN application utilizing the OpenRouter AI API. It acts as an advanced HR tool designed to solve the business problem of manually evaluating employee performance by providing quantifiable metrics, unified databases, and LLM-powered context-aware recommendations for promotions, skill gaps, and professional feedback.

### Architecture Flow
1. **User Auth**: Admin registers/logs in to receive an encrypted JWT token.
2. **Employee Management**: Express API endpoints handle CRUD data flowing to a MongoDB Atlas cluster.
3. **AI Recommendations**: When requested, the Node backend compiles individual employee stats into an engineered prompt for OpenRouter.
4. **Data Viz**: React frontend parses the database and returns it graphically.

## 2. Complete Folder Structure
```text
employee-performance-system/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── aiController.js
│   │   ├── authController.js
│   │   └── employeeController.js
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   └── errorMiddleware.js
│   ├── models/
│   │   ├── Employee.js
│   │   └── User.js
│   ├── routes/
│   │   ├── aiRoutes.js
│   │   ├── authRoutes.js
│   │   └── employeeRoutes.js
│   ├── services/
│   │   └── aiService.js
│   ├── utils/
│   │   ├── asyncHandler.js
│   │   └── generateToken.js
│   ├── server.js
│   ├── package.json
│   └── .env
│
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   │   └── axios.js
│   │   ├── components/
│   │   │   ├── EmployeeForm.jsx
│   │   │   ├── Navbar.jsx
│   │   │   ├── ProtectedRoute.jsx
│   │   │   └── Sidebar.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── layouts/
│   │   │   └── DashboardLayout.jsx
│   │   ├── pages/
│   │   │   ├── AIRecommendation.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Employees.jsx
│   │   │   ├── Login.jsx
│   │   │   └── Signup.jsx
│   │   ├── index.css
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── tailwind.config.js
```

## 3. Final Run Commands (Terminal)

### Backend
Open a terminal in the `backend` directory:
```bash
cd backend
npm install
npm run dev
```

### Frontend
Open a split terminal in the `frontend` directory:
```bash
cd frontend
npm install
npm run dev
```

*Note: Ensure your MongoDB cluster is active and `.env` properties are set.*
