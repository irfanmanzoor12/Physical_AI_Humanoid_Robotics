# Physical AI Textbook Frontend

Minimal Next.js frontend with Better Auth for the Physical AI & Humanoid Robotics textbook.

## Features

- ✅ User authentication (Better Auth)
- ✅ Profile capture (AI level, robotics background)
- ✅ Session management
- ✅ Personalization ready
- ✅ Urdu translation support (language preference)

## Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Setup Database

Create a PostgreSQL database:

```sql
CREATE DATABASE physical_ai_textbook;
```

### 3. Configure Environment

Create `.env.local`:

```bash
BETTER_AUTH_SECRET=your-secret-key-min-32-chars-long
BETTER_AUTH_URL=http://localhost:3000
DATABASE_URL=postgresql://user:password@localhost:5432/physical_ai_textbook
RAG_API_URL=http://localhost:8000
```

### 4. Initialize Database

Better Auth will automatically create required tables on first run.

### 5. Start Development Server

```bash
npm run dev
```

App will be available at `http://localhost:3000`

## Project Structure

```
frontend/
├── app/
│   ├── api/
│   │   ├── auth/[...all]/route.ts    # Better Auth API routes
│   │   └── profile/route.ts          # Profile update endpoint
│   ├── auth/
│   │   ├── signin/page.tsx           # Sign in page
│   │   └── signup/page.tsx           # Sign up with profile capture
│   ├── profile/page.tsx              # Profile management
│   └── page.tsx                      # Home page
├── lib/
│   ├── auth.ts                       # Better Auth server config
│   └── auth-client.ts                # Better Auth client hooks
└── package.json
```

## User Profile Schema

Users are created with:
- `email` (required)
- `password` (required, hashed)
- `name` (required)
- `aiLevel`: beginner | intermediate | advanced | expert
- `roboticsBackground`: none | hobbyist | academic | professional
- `preferredLanguage`: en | ur

## Integration with RAG Backend

The frontend calls the FastAPI RAG backend (`http://localhost:8000`) for:
- Document ingestion
- Question answering
- Personalized responses (based on user profile)
- Translation (based on language preference)

## Authentication Flow

1. User signs up with email, password, and learning profile
2. Better Auth creates user in PostgreSQL
3. Session token stored in HTTP-only cookie
4. User preferences used for RAG prompt conditioning
5. Language preference triggers translation

## Next Steps

After auth scaffolding:
1. Implement personalized RAG queries (prompt conditioning)
2. Add Urdu translation via OpenAI
3. Build minimal textbook viewer
4. Create RAG chat interface
