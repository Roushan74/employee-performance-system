# Postman API Testing & PDF Documentation Guide

## 1. Postman API Testing
When you test the APIs, use Postman Collections.

### a. `POST /api/auth/signup`
**Headers:** `Content-Type: application/json`
**Body:**
```json
{
  "name": "Admin User",
  "email": "admin@test.com",
  "password": "password123"
}
```

### b. `POST /api/auth/login`
**Headers:** `Content-Type: application/json`
**Body:**
```json
{
  "email": "admin@test.com",
  "password": "password123"
}
```
*Note: Copy the `token` from the response.*

### c. `POST /api/employees` (Protected)
**Headers:** 
- `Content-Type: application/json`
- `Authorization`: `Bearer YOUR_COPIED_TOKEN`
**Body:**
```json
{
  "name": "Aman Verma",
  "email": "aman@gmail.com",
  "department": "Development",
  "skills": ["React", "Node.js", "MongoDB"],
  "performanceScore": 85,
  "experience": 3
}
```

### d. `GET /api/employees/search?department=Development` (Protected)
**Headers:** `Authorization`: `Bearer YOUR_TOKEN`
**Query Params:** `department` = `Development`

### e. `POST /api/ai/recommend` (Protected)
**Headers:** `Authorization`: `Bearer YOUR_TOKEN`
**Body:**
```json
{
  "employeeId": "THE_ID_OF_AN_EMPLOYEE"
}
```

---

## 2. PDF Documentation Blueprint (For Submission)
Compile your final submission with the following sequence:

1. **Cover Page**: Project Title, Your Name, Date.
2. **Project Overview**: Copy from `README.md`.
3. **Technologies Used**: Highlight MERN Stack + Vite + OpenRouter.
4. **System Architecture**: Brief diagram/explanation of data flow.
5. **Folder Structure**: Show the scalable layout.
6. **Code Explanation**: Briefly talk about MVC backend implementation and React context routing.
7. **Required Screenshots**:
   - VS Code (Show the code and active terminals).
   - React Frontend (Login, Dashboard charts, Employee Form).
   - MongoDB Collections (Show Atlas data entries).
   - Postman APIs (Test signup, login, get employees).
   - AI Recommendation Output (Show the generated tier logic in UI).
   - Render Successful deployment screen.
   - GitHub Repository.
8. **Conclusion & Future Enhancements**: Role-based access, export to CSV mapping.
