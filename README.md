# YouTube Companion Dashboard

A full-stack web application that integrates with YouTube Data API v3 to help content creators manage their videos with AI-powered insights, comment management, and organized note-taking.

## 🚀 Features

- **YouTube OAuth Authentication** - Secure login with Google OAuth 2.0
- **Video Management** - View detailed video statistics and metadata
- **Metadata Editor** - Update video titles and descriptions directly
- **Comment Management** - Add, reply to, and delete comments
- **Smart Notes** - Create searchable notes with tag filtering
- **AI Title Suggestions** - Get 3 AI-powered title improvements using Google Gemini (Free!)
- **Event Logging** - Comprehensive logging of all operations in the database

## 📋 Prerequisites

- Node.js 18+ and npm
- Google Cloud Project with YouTube Data API v3 enabled
- Google Gemini API key (Free!)

## 🛠️ Setup Instructions

### 1. Clone the Repository

```bash
cd cactro
```

### 2. Set Up Google Cloud & YouTube API

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Enable **YouTube Data API v3**
4. Create OAuth 2.0 credentials:
   - Application type: Web application
   - Authorized redirect URIs: `http://localhost:5000/auth/google/callback`
5. Copy the Client ID and Client Secret

### 3. Get Google Gemini API Key (Free!)

1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Click "Create API Key"
3. Copy your API key

### 4. Configure Environment Variables

Create a `.env` file in the **server** directory:

```bash
cd server
cp ../.env.example .env
```

Edit `server/.env` with your credentials:

```env
# Server Configuration
PORT=5000
NODE_ENV=development
SESSION_SECRET=your-super-secret-session-key-change-this

# Database (SQLite - automatically created!)
DATABASE_URL=file:./dev.db

# YouTube API Configuration
YOUTUBE_CLIENT_ID=your-google-oauth-client-id
YOUTUBE_CLIENT_SECRET=your-google-oauth-client-secret
YOUTUBE_API_KEY=your-youtube-api-key
YOUTUBE_REDIRECT_URI=http://localhost:5000/auth/google/callback

# Google Gemini AI Configuration (Free!)
GEMINI_API_KEY=your-gemini-api-key

# Frontend URL
CLIENT_URL=http://localhost:3000
```

### 5. Install Dependencies and Set Up Database

```bash
# Install all dependencies
npm install

# Set up SQLite database (automatic!)
cd server
npm run prisma:generate
npm run prisma:migrate
cd ..
```

The SQLite database will be automatically created at `server/dev.db`.

### 6. Start the Application

From the root directory:

```bash
npm run dev
```

This starts both the backend (port 5000) and frontend (port 3000).

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000

🎉 **That's it!** No Docker, no PostgreSQL installation needed!

## 📖 Usage Guide

### 1. Upload a Video to YouTube

Before using the app, manually upload an **unlisted** video to your YouTube channel:

1. Go to [YouTube Studio](https://studio.youtube.com/)
2. Click "Create" → "Upload videos"
3. Upload your video and set visibility to **Unlisted**
4. Note the Video ID (found in the URL: `youtube.com/watch?v=VIDEO_ID`)

### 2. Sign In

1. Navigate to http://localhost:3000
2. Click "Sign in with Google"
3. Authorize the application to access your YouTube account

### 3. Load Your Video

1. Enter your video ID in the dashboard
2. Click "Load Video"
3. View video details, stats, and metadata

### 4. Manage Your Video

- **Edit Metadata**: Click "Edit" to update title/description
- **Add Comments**: Write and post comments on your video
- **Reply to Comments**: Click "Reply" on any comment
- **Delete Comments**: Remove your comments with the delete button
- **Create Notes**: Add improvement ideas with searchable tags
- **AI Suggestions**: Generate 3 optimized title suggestions

## 📡 API Endpoints

### Authentication

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/auth/google` | Initiate OAuth flow |
| GET | `/auth/google/callback` | OAuth callback |
| POST | `/auth/logout` | Logout user |
| GET | `/auth/me` | Get current user |

### Videos

| Method | Endpoint | Description | Request Body |
|--------|----------|-------------|--------------|
| GET | `/api/videos/:videoId` | Get video details | - |
| PUT | `/api/videos/:videoId` | Update video metadata | `{ title?, description? }` |
| GET | `/api/videos/:videoId/ai-suggestions` | Get AI title suggestions | - |

### Comments

| Method | Endpoint | Description | Request Body |
|--------|----------|-------------|--------------|
| GET | `/api/comments/video/:videoId` | Get video comments | - |
| POST | `/api/comments/video/:videoId` | Add comment | `{ text }` |
| POST | `/api/comments/:commentId/reply` | Reply to comment | `{ text }` |
| DELETE | `/api/comments/:commentId` | Delete comment | - |

### Notes

| Method | Endpoint | Description | Request Body | Query Params |
|--------|----------|-------------|--------------|--------------|
| GET | `/api/notes/video/:videoId` | Get notes for video | - | `search?, tags?` |
| POST | `/api/notes/video/:videoId` | Create note | `{ content, tags[] }` | - |
| PUT | `/api/notes/:noteId` | Update note | `{ content?, tags[]? }` | - |
| DELETE | `/api/notes/:noteId` | Delete note | - | - |
| GET | `/api/notes/search` | Search all notes | - | `q?, tags?` |

## 🗄️ Database Schema

### User Table

Stores authenticated user information and OAuth tokens.

```sql
CREATE TABLE users (
  id           UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  google_id    VARCHAR UNIQUE NOT NULL,
  email        VARCHAR UNIQUE NOT NULL,
  name         VARCHAR,
  picture      VARCHAR,
  access_token TEXT NOT NULL,
  refresh_token TEXT,
  created_at   TIMESTAMP DEFAULT NOW(),
  updated_at   TIMESTAMP DEFAULT NOW()
);
```

**Indexes:**
- `google_id` (unique)
- `email` (unique)

### Note Table

Stores user notes with searchable tags.

```sql
CREATE TABLE notes (
  id         UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id    UUID REFERENCES users(id) ON DELETE CASCADE,
  video_id   VARCHAR NOT NULL,
  content    TEXT NOT NULL,
  tags       VARCHAR[] DEFAULT '{}',
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

**Indexes:**
- `user_id`
- `video_id`
- `tags` (GIN index for array search)

### EventLog Table

Captures all system events and user operations.

```sql
CREATE TABLE event_logs (
  id         UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id    UUID REFERENCES users(id) ON DELETE SET NULL,
  event_type VARCHAR NOT NULL,
  resource   VARCHAR NOT NULL,
  action     VARCHAR NOT NULL,
  metadata   JSONB,
  ip_address VARCHAR,
  user_agent VARCHAR,
  timestamp  TIMESTAMP DEFAULT NOW()
);
```

**Indexes:**
- `user_id`
- `event_type`
- `timestamp`

**Event Types:**
- `AUTH_LOGIN` - User login
- `AUTH_LOGOUT` - User logout
- `VIDEO_FETCH` - Video details retrieved
- `VIDEO_UPDATE` - Video metadata updated
- `COMMENT_FETCH` - Comments retrieved
- `COMMENT_ADD` - Comment added
- `COMMENT_REPLY` - Reply to comment
- `COMMENT_DELETE` - Comment deleted
- `NOTE_CREATE` - Note created
- `NOTE_UPDATE` - Note updated
- `NOTE_DELETE` - Note deleted
- `NOTE_FETCH` - Notes retrieved
- `NOTE_SEARCH` - Notes searched
- `AI_SUGGESTION_GENERATE` - AI suggestions generated

## 🏗️ Project Structure

```
cactro/
├── server/                  # Backend (Express + Prisma)
│   ├── prisma/
│   │   └── schema.prisma   # Database schema
│   ├── src/
│   │   ├── config/         # Passport OAuth config
│   │   ├── middleware/     # Auth middleware
│   │   ├── routes/         # API routes
│   │   ├── services/       # Business logic
│   │   └── index.ts        # Server entry point
│   └── package.json
├── client/                  # Frontend (Next.js)
│   ├── src/
│   │   ├── app/            # Next.js app router
│   │   ├── components/     # React components
│   │   └── lib/            # API client
│   └── package.json
├── docker-compose.yml       # PostgreSQL container
├── .env.example            # Environment template
└── package.json            # Root workspace config
```

## 🧪 Testing

### Manual Testing Checklist

- [ ] OAuth login flow works
- [ ] Video details load correctly
- [ ] Title and description can be updated
- [ ] Comments can be added, replied to, and deleted
- [ ] Notes can be created with tags
- [ ] Search and tag filtering works
- [ ] AI suggestions generate 3 titles
- [ ] All events are logged in database

### Database Verification

Check event logs:

```bash
cd server
npx prisma studio
```

Navigate to the `event_logs` table to see all captured events.

## 🚀 Deployment

### Backend Deployment (e.g., Railway, Render)

1. Set environment variables
2. Run migrations: `npm run prisma:migrate`
3. Start server: `npm start`

### Frontend Deployment (e.g., Vercel)

1. Set `NEXT_PUBLIC_API_URL` to your backend URL
2. Deploy with `npm run build`

## 🔒 Security Notes

- OAuth tokens are stored encrypted in the database
- Session secret should be a strong random string in production
- Use HTTPS in production
- Set `NODE_ENV=production` for production deployments
- Enable CORS only for trusted origins

## 🛠️ Tech Stack

**Backend:**
- Node.js + Express.js
- TypeScript
- Prisma ORM
- SQLite (no Docker required!)
- Passport.js (OAuth 2.0)
- YouTube Data API v3
- Google Gemini API (Free!)

**Frontend:**
- Next.js 14 (App Router)
- React
- TypeScript
- Tailwind CSS
- Axios

## 📝 License

This project is for educational purposes.

## 🤝 Support

For issues or questions, please check:
- [YouTube Data API Documentation](https://developers.google.com/youtube/v3)
- [Prisma Documentation](https://www.prisma.io/docs)
- [Next.js Documentation](https://nextjs.org/docs)

---

**Built with ❤️ for YouTube Content Creators**
