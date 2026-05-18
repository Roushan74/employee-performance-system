# Render Deployment Guide

Follow these exact steps to deploy the application on Render.

## 1. Environment Requirements
Both frontend and backend require remote hosting variables.

### Backend `.env` on Render:
- `MONGO_URI`: Your production MongoDB Atlas Connection String
- `JWT_SECRET`: A very strong random string
- `PORT`: `10000` (Render default dynamic port)
- `OPENROUTER_API_KEY`: Your OpenRouter Account API Key

## 2. Backend Web Service Deployment
1. Push your repository to GitHub (`git init`, `git add .`, `git commit -m "Initial commit"`, `git push origin main`).
2. Log into Render.com -> Click **New Web Service**.
3. Select your GitHub repository.
4. Set name: `ai-hr-backend`
5. Root Directory: `backend`
6. Runtime: `Node`
7. Build Command: `npm install`
8. Start Command: `node server.js`
9. Add the Environment Variables under Advanced.
10. Click **Deploy**. Note your live Backend URL formatting: `https://ai-hr-backend.onrender.com`

## 3. Frontend Static Site Deployment
Before deploying the frontend, update `frontend/src/api/axios.js` to point to the live Render Backend URL instead of `http://localhost:5000/api`.

1. Go back to Render Dashboard -> **New Static Site**.
2. Select your repository.
3. Root Directory: `frontend`
4. Build Command: `npm run build`
5. Publish Directory: `dist`
6. Click **Deploy**.

## 4. Git Commands Recap
```bash
git init
git add .
git commit -m "Initial MERN AI Employee Analytics System"
git branch -M main
git remote add origin YOUR_REPO_URL
git push -u origin main
```
