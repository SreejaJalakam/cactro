# Deployment Configuration

This project is configured for deployment to:
- **Frontend**: Vercel
- **Backend**: Render

## Quick Deploy

### Backend (Render)
[![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy)

1. Click the button above
2. Connect your GitHub repository
3. Set environment variables (see DEPLOYMENT.md)
4. Deploy!

### Frontend (Vercel)
[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/YOUR_USERNAME/youtube-companion-dashboard)

1. Click the button above
2. Set `NEXT_PUBLIC_API_URL` to your Render backend URL
3. Deploy!

## Configuration Files

- `render.yaml` - Render service configuration
- `vercel.json` - Vercel deployment configuration

## Full Guide

See [DEPLOYMENT.md](./DEPLOYMENT.md) for complete step-by-step instructions.

## Environment Variables

### Backend (Render)
```
NODE_ENV=production
DATABASE_URL=file:./dev.db
YOUTUBE_CLIENT_ID=...
YOUTUBE_CLIENT_SECRET=...
YOUTUBE_API_KEY=...
YOUTUBE_REDIRECT_URI=https://your-app.onrender.com/auth/google/callback
GEMINI_API_KEY=...
CLIENT_URL=https://your-app.vercel.app
SESSION_SECRET=...
```

### Frontend (Vercel)
```
NEXT_PUBLIC_API_URL=https://your-app.onrender.com
```

## Post-Deployment

1. Update OAuth redirect URI in Google Cloud Console
2. Test all features
3. Monitor logs for errors

---

**Need help?** See [DEPLOYMENT.md](./DEPLOYMENT.md) for troubleshooting.
