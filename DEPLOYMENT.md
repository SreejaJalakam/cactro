# 🚀 Deployment Guide

## Overview

This guide will help you deploy the YouTube Companion Dashboard to production using:
- **Frontend**: Vercel (Next.js hosting)
- **Backend**: Render (Node.js + SQLite with persistent disk)

**Total Time**: ~15 minutes  
**Cost**: $0 (both platforms have free tiers)

---

## Prerequisites

- GitHub account
- Vercel account (sign up at [vercel.com](https://vercel.com))
- Render account (sign up at [render.com](https://render.com))
- Your API keys ready (see `API_KEYS_GUIDE.md`)

---

## Step 1: Push to GitHub

### 1.1 Initialize Git Repository

```bash
cd c:\Users\Sreeja\Downloads\cactro
git init
git add .
git commit -m "Initial commit - YouTube Companion Dashboard"
```

### 1.2 Create GitHub Repository

1. Go to [github.com/new](https://github.com/new)
2. Repository name: `youtube-companion-dashboard`
3. Make it **Private** (contains API keys in .env)
4. Click "Create repository"

### 1.3 Push to GitHub

```bash
git remote add origin https://github.com/YOUR_USERNAME/youtube-companion-dashboard.git
git branch -M main
git push -u origin main
```

---

## Step 2: Deploy Backend to Render

### 2.1 Create New Web Service

1. Go to [dashboard.render.com](https://dashboard.render.com)
2. Click "New +" → "Web Service"
3. Connect your GitHub repository
4. Select `youtube-companion-dashboard`

### 2.2 Configure Service

**Basic Settings:**
- **Name**: `youtube-companion-api`
- **Region**: Oregon (US West)
- **Branch**: `main`
- **Root Directory**: `server`
- **Runtime**: Node
- **Build Command**: `npm install && npx prisma generate && npx prisma migrate deploy && npm run build`
- **Start Command**: `npm start`

**Plan:**
- Select **Free** tier

### 2.3 Add Persistent Disk for SQLite

1. Scroll to "Disks" section
2. Click "Add Disk"
3. **Name**: `sqlite-data`
4. **Mount Path**: `/opt/render/project/src/server/prisma`
5. **Size**: 1 GB
6. Click "Save"

### 2.4 Set Environment Variables

Click "Environment" tab and add:

```
NODE_ENV=production
DATABASE_URL=file:./dev.db
PORT=10000

YOUTUBE_CLIENT_ID=your-client-id.apps.googleusercontent.com
YOUTUBE_CLIENT_SECRET=your-client-secret
YOUTUBE_API_KEY=your-youtube-api-key
YOUTUBE_REDIRECT_URI=https://youtube-companion-api.onrender.com/auth/google/callback
GEMINI_API_KEY=your-gemini-api-key
CLIENT_URL=https://your-app.vercel.app
SESSION_SECRET=your-random-secret-key-here
```

> **Note**: Replace `your-app.vercel.app` with your actual Vercel URL (we'll get this in Step 3)

### 2.5 Deploy

1. Click "Create Web Service"
2. Wait for deployment (5-10 minutes)
3. Copy your backend URL: `https://youtube-companion-api.onrender.com`

---

## Step 3: Deploy Frontend to Vercel

### 3.1 Import Repository

1. Go to [vercel.com/new](https://vercel.com/new)
2. Click "Import Git Repository"
3. Select `youtube-companion-dashboard`
4. Click "Import"

### 3.2 Configure Project

**Framework Preset**: Next.js (auto-detected)

**Root Directory**: `client`

**Build Settings**:
- Build Command: `npm run build` (auto-detected)
- Output Directory: `.next` (auto-detected)
- Install Command: `npm install` (auto-detected)

### 3.3 Set Environment Variables

Click "Environment Variables" and add:

```
NEXT_PUBLIC_API_URL=https://youtube-companion-api.onrender.com
```

> **Note**: Use your actual Render backend URL from Step 2.5

### 3.4 Deploy

1. Click "Deploy"
2. Wait for deployment (2-3 minutes)
3. Copy your frontend URL: `https://your-app.vercel.app`

---

## Step 4: Update OAuth Redirect URI

### 4.1 Update Google Cloud Console

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Select your project
3. Go to "Credentials"
4. Edit your OAuth 2.0 Client ID
5. Add to "Authorized redirect URIs":
   ```
   https://youtube-companion-api.onrender.com/auth/google/callback
   ```
6. Click "Save"

### 4.2 Update Render Environment Variables

1. Go back to Render dashboard
2. Update `CLIENT_URL` to your Vercel URL:
   ```
   CLIENT_URL=https://your-app.vercel.app
   ```
3. Click "Save Changes"
4. Render will automatically redeploy

---

## Step 5: Test Your Deployment

### 5.1 Visit Your App

Go to your Vercel URL: `https://your-app.vercel.app`

### 5.2 Test Features

1. ✅ Click "Sign in with Google"
2. ✅ Authorize the application
3. ✅ Upload an unlisted video to YouTube
4. ✅ Enter video ID in dashboard
5. ✅ Test all features:
   - View video details
   - Update title/description
   - Add comments
   - Create notes with tags
   - Generate AI title suggestions

### 5.3 Check Database Persistence

1. Create a note
2. Wait 5 minutes
3. Refresh the page
4. Note should still be there ✅

---

## Troubleshooting

### Backend won't start
- Check Render logs for errors
- Verify all environment variables are set
- Ensure persistent disk is mounted correctly

### OAuth errors
- Verify redirect URI in Google Cloud Console
- Check `YOUTUBE_REDIRECT_URI` in Render
- Ensure `CLIENT_URL` matches Vercel URL

### Frontend can't connect to backend
- Check `NEXT_PUBLIC_API_URL` in Vercel
- Verify backend is running on Render
- Check CORS settings in backend

### Database not persisting
- Verify persistent disk is mounted
- Check disk mount path: `/opt/render/project/src/server/prisma`
- Ensure `DATABASE_URL=file:./dev.db`

---

## Deployment URLs

After deployment, you'll have:

- **Frontend**: `https://your-app.vercel.app`
- **Backend API**: `https://youtube-companion-api.onrender.com`
- **Database**: Stored on Render persistent disk

---

## Automatic Deployments

Both platforms support automatic deployments:

- **Vercel**: Auto-deploys on push to `main` branch
- **Render**: Auto-deploys on push to `main` branch

Just push your changes to GitHub and both will redeploy automatically!

---

## Monitoring

### Vercel Dashboard
- View deployment logs
- Monitor build times
- Check analytics

### Render Dashboard
- View application logs
- Monitor resource usage
- Check disk usage

---

## Cost Breakdown

| Service | Plan | Cost | Limits |
|---------|------|------|--------|
| Vercel | Free | $0 | 100 GB bandwidth/month |
| Render | Free | $0 | 750 hours/month, sleeps after 15min inactivity |
| Total | | **$0** | Perfect for development & demos |

> **Note**: Render free tier sleeps after 15 minutes of inactivity. First request after sleep takes ~30 seconds to wake up.

---

## Production Recommendations

For production use, consider:

1. **Upgrade Render to Starter ($7/month)**
   - No sleep
   - Better performance
   - More disk space

2. **Use PostgreSQL instead of SQLite**
   - Better for concurrent users
   - Render provides free PostgreSQL

3. **Add monitoring**
   - Sentry for error tracking
   - LogRocket for user sessions

4. **Enable HTTPS only**
   - Already enabled by default on both platforms ✅

---

## Next Steps

1. Share your deployed URL with users
2. Monitor usage and errors
3. Collect feedback
4. Iterate and improve

---

**Congratulations! Your app is live! 🎉**

You now have a fully deployed, production-ready YouTube Companion Dashboard with:
- ✅ Free hosting
- ✅ Automatic deployments
- ✅ Persistent database
- ✅ HTTPS enabled
- ✅ Professional URLs
