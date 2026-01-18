# 🚀 Quick Start Guide

## Prerequisites Checklist

Before you begin, make sure you have:
- ✅ Node.js 18+ installed
- ✅ npm installed
- ✅ A Google account

## Step-by-Step Setup (5 Minutes)

### 1. Get Your API Keys

You need 3 API keys from Google (all free!):

#### A. YouTube OAuth Credentials
1. Visit [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project
3. Enable "YouTube Data API v3"
4. Create OAuth 2.0 credentials
5. Add redirect URI: `http://localhost:5000/auth/google/callback`
6. Copy **Client ID** and **Client Secret**

#### B. YouTube API Key
1. In the same Google Cloud project
2. Go to Credentials → Create Credentials → API Key
3. Copy the **API Key**

#### C. Google Gemini API Key (Free!)
1. Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Click "Create API Key"
3. Copy the **Gemini API Key**

📖 **Detailed instructions**: See [API_KEYS_GUIDE.md](./API_KEYS_GUIDE.md)

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment

Create `.env` file in the `server` directory:

```bash
cd server
cp ../.env.example .env
```

Edit `server/.env` and paste your API keys:

```env
# YouTube API Configuration
YOUTUBE_CLIENT_ID=your-client-id.apps.googleusercontent.com
YOUTUBE_CLIENT_SECRET=your-client-secret
YOUTUBE_API_KEY=your-api-key
YOUTUBE_REDIRECT_URI=http://localhost:5000/auth/google/callback

# Google Gemini AI (Free!)
GEMINI_API_KEY=your-gemini-api-key

# Database (already configured)
DATABASE_URL=file:./dev.db

# Server
PORT=5000
SESSION_SECRET=your-random-secret-key
CLIENT_URL=http://localhost:3000
```

### 4. Initialize Database

```bash
npm run prisma:generate
npm run prisma:migrate
cd ..
```

The SQLite database will be created automatically at `server/dev.db`.

### 5. Start the Application

```bash
npm run dev
```

This starts:
- **Backend**: http://localhost:5000
- **Frontend**: http://localhost:3000

### 6. Use the Application

1. Open http://localhost:3000
2. Click "Sign in with Google"
3. Authorize the app
4. Upload an unlisted video to YouTube (via YouTube Studio)
5. Enter the video ID in the dashboard
6. Start managing your video!

## Features You Can Test

✅ **Video Management**
- View video details and statistics
- Update title and description

✅ **Comment Management**
- Add comments to your video
- Reply to comments
- Delete your comments

✅ **Smart Notes**
- Create notes with tags
- Search notes by content
- Filter notes by tags

✅ **AI Title Suggestions**
- Get 3 AI-powered title improvements
- Powered by Google Gemini (free!)

✅ **Event Logging**
- All actions are logged in the database
- View logs in Prisma Studio: `cd server && npm run prisma:studio`

## Troubleshooting

### "Invalid OAuth credentials"
- Check your `YOUTUBE_CLIENT_ID` and `YOUTUBE_CLIENT_SECRET`
- Verify redirect URI matches exactly

### "API key not valid"
- Check your `YOUTUBE_API_KEY`
- Ensure YouTube Data API v3 is enabled

### "Gemini API error"
- Check your `GEMINI_API_KEY`
- Verify you haven't exceeded free tier limits (1,500/day)

### Port already in use
- Change `PORT` in `server/.env`
- Update `CLIENT_URL` accordingly

## What Makes This Special?

🎉 **No Docker Required** - SQLite runs in-process
🎉 **No PostgreSQL Installation** - File-based database
🎉 **100% Free APIs** - Google Gemini instead of paid OpenAI
🎉 **3-Minute Setup** - Fastest way to get started
🎉 **Single File Database** - Easy to backup and share

## Project Structure

```
cactro/
├── server/              # Backend (Express + Prisma)
│   ├── prisma/
│   │   └── schema.prisma
│   ├── src/
│   │   ├── routes/      # API endpoints
│   │   ├── services/    # Business logic
│   │   └── index.ts
│   ├── dev.db          # SQLite database (auto-created)
│   └── .env            # Your API keys HERE
├── client/              # Frontend (Next.js)
│   └── src/
│       ├── app/
│       └── components/
└── package.json
```

## Next Steps

1. **Upload a test video** to YouTube (unlisted)
2. **Get the video ID** from the URL
3. **Test all features** in the dashboard
4. **Check event logs** in Prisma Studio
5. **Ready to submit!** 🎉

---

**Need help?** Check out:
- [README.md](./README.md) - Full documentation
- [SETUP.md](./SETUP.md) - Detailed setup guide
- [API_KEYS_GUIDE.md](./API_KEYS_GUIDE.md) - API keys walkthrough
