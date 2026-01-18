# API Keys Setup Guide

## 🔑 Required API Keys

You need 3 sets of credentials from Google:
1. **YouTube OAuth Credentials** (Client ID + Client Secret)
2. **YouTube API Key**
3. **Google Gemini API Key** (Free!)

---

## 1. YouTube Data API v3 Setup

### Step 1: Create Google Cloud Project

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Click "Select a project" → "New Project"
3. Enter project name: `YouTube Dashboard`
4. Click "Create"

### Step 2: Enable YouTube Data API v3

1. In the search bar, type "YouTube Data API v3"
2. Click on the API
3. Click "Enable"

### Step 3: Create OAuth 2.0 Credentials

1. Go to "Credentials" (left sidebar)
2. Click "Create Credentials" → "OAuth client ID"
3. If prompted, configure OAuth consent screen:
   - User Type: **External**
   - App name: `YouTube Companion Dashboard`
   - User support email: Your email
   - Developer contact: Your email
   - Scopes: Add these scopes:
     - `https://www.googleapis.com/auth/youtube.readonly`
     - `https://www.googleapis.com/auth/youtube.force-ssl`
   - Test users: Add your Google account email
   - Click "Save and Continue"

4. Back to Credentials → "Create Credentials" → "OAuth client ID"
   - Application type: **Web application**
   - Name: `YouTube Dashboard OAuth`
   - Authorized redirect URIs: `http://localhost:5000/auth/google/callback`
   - Click "Create"

5. **Copy the Client ID and Client Secret** - you'll need these!

### Step 4: Create API Key

1. Go to "Credentials"
2. Click "Create Credentials" → "API key"
3. **Copy the API key** - you'll need this!
4. (Optional) Click "Restrict Key" and select "YouTube Data API v3"

---

## 2. Google Gemini API Key (Free!)

### Get Your Free API Key

1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Click "Create API Key"
4. Select your Google Cloud project (or create a new one)
5. **Copy the API key** - you'll need this!

### Free Tier Limits

✅ **No credit card required!**
- 15 requests per minute
- 1,500 requests per day
- Perfect for this project!

---

## 3. Configure Your Application

Create a `.env` file in the `server` directory:

```bash
cd server
cp ../.env.example .env
```

Edit `server/.env` and add your credentials:

```env
# YouTube API Configuration
YOUTUBE_CLIENT_ID=your-client-id-here.apps.googleusercontent.com
YOUTUBE_CLIENT_SECRET=your-client-secret-here
YOUTUBE_API_KEY=your-youtube-api-key-here
YOUTUBE_REDIRECT_URI=http://localhost:5000/auth/google/callback

# Google Gemini AI Configuration (Free!)
GEMINI_API_KEY=your-gemini-api-key-here

# Database (already configured for SQLite)
DATABASE_URL=file:./dev.db

# Server Configuration
PORT=5000
NODE_ENV=development
SESSION_SECRET=change-this-to-a-random-string

# Frontend URL
CLIENT_URL=http://localhost:3000
```

---

## 4. Verify Setup

After setting up your `.env` file:

```bash
# Install dependencies (from root directory)
npm install

# Set up database
cd server
npm run prisma:generate
npm run prisma:migrate
cd ..

# Start the application
npm run dev
```

Visit http://localhost:3000 and you should see the login page!

---

## Troubleshooting

### "Invalid OAuth credentials"
- Double-check your `YOUTUBE_CLIENT_ID` and `YOUTUBE_CLIENT_SECRET`
- Ensure redirect URI in Google Cloud Console matches exactly: `http://localhost:5000/auth/google/callback`

### "API key not valid"
- Verify your `YOUTUBE_API_KEY` is correct
- Check that YouTube Data API v3 is enabled in your project

### "Gemini API error"
- Verify your `GEMINI_API_KEY` is correct
- Check you haven't exceeded the free tier limits (1,500 requests/day)

### "Access blocked: This app's request is invalid"
- Add your Google account as a test user in OAuth consent screen
- Make sure all required scopes are added

---

## Security Notes

⚠️ **Never commit your `.env` file to Git!**

The `.gitignore` file already excludes `.env` files, but always double-check before pushing code.

---

## Need Help?

- [YouTube Data API Documentation](https://developers.google.com/youtube/v3)
- [Google Gemini API Documentation](https://ai.google.dev/docs)
- [OAuth 2.0 Guide](https://developers.google.com/identity/protocols/oauth2)
