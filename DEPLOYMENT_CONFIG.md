# Deployment Configuration Guide for Render & Vercel

## ✅ Issues Fixed

### Frontend Issues (All Fixed ✓)

- ✓ **Dashboard.tsx** - Changed hardcoded `http://localhost:8000` to use `API_URL` from config
- ✓ **SignIn.tsx** - Changed hardcoded `http://localhost:8000/auth/login` to use `API_URL`
- ✓ **Services.tsx** - Changed hardcoded `http://localhost:8000/services/` to use `API_URL`

### Backend Issues (All Fixed ✓)

- ✓ **main.py** - Updated CORS to read `CORS_ORIGINS` from environment variables (supports multiple origins)
- ✓ **render.yaml** - Added `CORS_ORIGINS` environment variable

---

## 📋 Deployment Checklist

### FOR RENDER DEPLOYMENT (Backend + Database)

#### Step 1: Backend Environment Variables

Go to Render Dashboard → Your Backend Service → Environment

Add these environment variables:

```
DATABASE_URL=mysql+pymysql://user:password@host:3306/dbname
SECRET_KEY=your-secure-random-key-here
CORS_ORIGINS=http://localhost:5173,https://your-frontend-domain.vercel.app,https://your-render-frontend.onrender.com
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
```

**IMPORTANT:** Replace:

- `DATABASE_URL` with your actual MySQL connection string
- `SECRET_KEY` with a strong random key
- `CORS_ORIGINS` with your actual frontend URLs (comma-separated, NO SPACES)

#### Step 2: Connect Backend to Database

- Create a MySQL database (or use existing MySQL service)
- Update `DATABASE_URL` with the connection string in format: `mysql+pymysql://username:password@host:3306/database_name`

#### Step 3: Deploy

- Backend should auto-deploy from GitHub on push
- Verify deployment by visiting: `https://your-render-app.onrender.com/health`

---

### FOR VERCEL DEPLOYMENT (Frontend)

#### Step 1: Update Frontend Environment

Edit `frontend/.env.production`:

```
VITE_API_URL=https://your-render-backend.onrender.com
```

Replace `your-render-backend.onrender.com` with your actual Render backend URL

#### Step 2: Vercel Configuration

The `frontend/vercel.json` is already configured with correct rewrites for SPA routing.

#### Step 3: Deploy

- Connect your GitHub repo to Vercel
- Select `frontend` as the root directory
- Set build command: `npm run build`
- Set output directory: `dist`
- Add environment variable:
  ```
  VITE_API_URL=https://your-render-backend.onrender.com
  ```

#### Step 4: Verify

- Test signin: Navigate to `/signin` and try logging in
- Check network tab in DevTools to confirm API calls go to correct backend URL

---

## 🔧 Files to Update for Your Deployment

### Before Deploying to Render:

1. **backend/.env** (on Render server)
   - Set `DATABASE_URL` to your MySQL connection: `mysql+pymysql://user:password@host:3306/dbname`
   - Set `SECRET_KEY` to a strong random string
   - Set `CORS_ORIGINS` to your Vercel frontend URL

2. **backend/render.yaml**
   - ✓ Already configured to read environment variables
   - No changes needed

### Before Deploying to Vercel:

1. **frontend/.env.production**

   ```
   VITE_API_URL=https://your-render-backend.onrender.com
   ```

   Replace with your actual Render backend URL

2. **frontend/vercel.json**
   - ✓ Already configured correctly
   - No changes needed

3. **Vercel Project Settings**
   - Set `VITE_API_URL` environment variable in Vercel dashboard

---

## 🚀 Deployment Steps

### Deploy Backend to Render:

1. Push code to GitHub
2. Go to Render Dashboard
3. Create new Web Service
4. Select your repository
5. Set root directory to `backend/`
6. Add all environment variables (see checklist above)
7. Deploy

### Deploy Frontend to Vercel:

1. Push code to GitHub
2. Go to Vercel Dashboard
3. Create new project
4. Select your repository
5. Set root directory to `frontend/`
6. Add `VITE_API_URL` environment variable
7. Deploy

---

## 🔍 Testing After Deployment

### Test Backend:

```bash
curl https://your-render-backend.onrender.com/health
# Should return: {"status": "ok"}
```

### Test Frontend:

1. Visit your Vercel frontend URL
2. Click "Sign In"
3. Open DevTools → Network tab
4. Try to login
5. Verify API calls are going to your Render backend URL (not localhost)

---

## ❌ Common Issues & Fixes

### Issue: "CORS error" when signing in

- **Fix:** Update `CORS_ORIGINS` in Render backend environment variables to include your Vercel frontend URL

### Issue: "Failed to fetch" on dashboard

- **Fix:** Check that `VITE_API_URL` in vercel.json is set to correct Render backend URL

### Issue: Backend not connecting to database

- **Fix:** Verify `DATABASE_URL` is correct in Render environment variables

### Issue: "Port already in use" on Render

- **Fix:** Check `render.yaml` - should use `$PORT` variable (already configured)

---

## 📝 Summary of All Changes Made

✓ Fixed all hardcoded `localhost:8000` URLs in frontend to use environment variables
✓ Updated backend CORS to read from environment variables
✓ Added `CORS_ORIGINS` to render.yaml configuration
✓ Updated .env.production placeholder with correct format
✓ Created .env.example files for reference
✓ Created .vercelignore to exclude backend from Vercel build

All files are now deployment-ready!
