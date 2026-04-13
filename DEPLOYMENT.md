# Free Deployment Guide

This project is now ready for free deployment using **Vercel** (frontend) and **Railway** or **Render** (backend).

## Local Development

### Backend
```bash
cd backend
pip install -r requirements.txt
python main.py
```
Runs on http://localhost:8000

### Frontend
```bash
cd frontend
npm install
npm start
```
Runs on http://localhost:3000

---

## Free Deployment

### 1. Deploy Frontend to Vercel

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com) and sign in with GitHub
3. Click "Add New" → "Project"
4. Select your repository
5. Set **Root Directory** to `frontend`
6. Click "Deploy"

### 2. Deploy Backend to Railway or Render

#### Option A: Railway (Recommended)
1. Go to [railway.app](https://railway.app)
2. Sign in with GitHub
3. Click "New Project" → "Deploy from GitHub repo"
4. Select your repository
5. Add environment variables:
   - `DATABASE_URL` = `sqlite:///./app.db` (Railway will handle persistence)
   - `CORS_ORIGINS` = your Vercel frontend URL
6. Set **Start Command** to: `pip install -r requirements.txt && python main.py`

#### Option B: Render
1. Go to [render.com](https://render.com)
2. Sign in with GitHub
3. Click "New+" → "Web Service"
4. Select your repository
5. Set **Root Directory** to `backend`
6. Add environment variables
7. Set **Build Command** to: `pip install -r requirements.txt`
8. Set **Start Command** to: `python main.py`

### 3. Connect Frontend to Backend

In your frontend code, update API calls to use your backend URL:

```javascript
// frontend/src/api.js (or wherever you make API calls)
const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000/api';
```

Add to `frontend/.env.local`:
```
REACT_APP_API_URL=https://your-backend-url.railway.app/api
```

Then in your React components:
```javascript
const response = await fetch(`${process.env.REACT_APP_API_URL}/status`);
```

---

## Database

Data is stored in SQLite (`app.db`). On free tier services:
- **Railway/Render**: Database persists between restarts
- **Local SQLite**: Database file is created automatically

No setup needed! 🎉

---

## Cost

- **Frontend (Vercel)**: FREE
- **Backend (Railway/Render)**: FREE tier available
- **Database**: Included (SQLite)

**Total: $0/month**
