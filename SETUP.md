# YouTube Companion Dashboard - Setup Guide

## Quick Start (3 Minutes) ⚡

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment
Create `.env` file in the **server** directory:
```bash
cd server
cp ../.env.example .env
```

Fill in your credentials in `server/.env`:
- YouTube OAuth credentials from Google Cloud Console
- Google Gemini API key (Free!)
- Database URL is already set: `file:./dev.db`

### 3. Initialize Database (Automatic!)
```bash
npm run prisma:generate
npm run prisma:migrate
cd ..
```

The SQLite database will be created automatically at `server/dev.db`.

### 4. Start Application
```bash
npm run dev
```

Visit http://localhost:3000 and sign in with Google! 🎉

## Getting YouTube API Credentials

1. Go to https://console.cloud.google.com/
2. Create a new project
3. Enable "YouTube Data API v3"
4. Go to "Credentials" → "Create Credentials" → "OAuth 2.0 Client ID"
5. Configure OAuth consent screen
6. Add authorized redirect URI: `http://localhost:5000/auth/google/callback`
7. Copy Client ID and Client Secret to `server/.env`

## Getting Google Gemini API Key (Free!)

1. Go to https://makersuite.google.com/app/apikey
2. Click "Create API Key"
3. Copy to `server/.env` as `GEMINI_API_KEY`

**No credit card required!** Gemini offers:
- 15 requests per minute
- 1500 requests per day
- Perfect for development and testing

## Troubleshooting

**OAuth error:**
- Verify redirect URI matches exactly in Google Cloud Console
- Check CLIENT_ID and CLIENT_SECRET in `server/.env`

**Port already in use:**
- Change PORT in `server/.env` (default: 5000)
- Update CLIENT_URL accordingly

**Database error:**
- Delete `server/dev.db` and run migrations again
- Check that `DATABASE_URL=file:./dev.db` in `server/.env`

**AI suggestions not working:**
- Verify GEMINI_API_KEY is set in `server/.env`
- Check API key is valid at https://makersuite.google.com/app/apikey

## Project Commands

```bash
# Development
npm run dev              # Start both server and client
npm run dev:server       # Start backend only
npm run dev:client       # Start frontend only

# Database
cd server
npm run prisma:studio    # Open Prisma Studio (database GUI)
npm run prisma:migrate   # Run migrations
npm run prisma:generate  # Generate Prisma client

# Production
npm run build            # Build both server and client
npm start                # Start production server
```

## Environment Variables Reference

```env
# Required
YOUTUBE_CLIENT_ID=        # From Google Cloud Console
YOUTUBE_CLIENT_SECRET=    # From Google Cloud Console
YOUTUBE_API_KEY=          # From Google Cloud Console
GEMINI_API_KEY=          # From Google AI Studio (Free!)
DATABASE_URL=file:./dev.db  # SQLite database path

# Optional (defaults shown)
PORT=5000
NODE_ENV=development
SESSION_SECRET=your-secret-key
CLIENT_URL=http://localhost:3000
YOUTUBE_REDIRECT_URI=http://localhost:5000/auth/google/callback
```

## What's Different from Standard Setup?

✅ **No Docker required** - SQLite runs in-process
✅ **No PostgreSQL installation** - Everything is file-based
✅ **Free AI API** - Google Gemini instead of paid OpenAI
✅ **Faster setup** - 3 minutes instead of 10+
✅ **Single file database** - Easy to backup and move

