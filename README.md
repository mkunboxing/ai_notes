# AI Notes App

A Next.js application that allows users to create, edit, and manage notes with AI-powered features.

## Features

- Authentication with Supabase (email/password and Google)
- Create, edit, and delete notes
- AI summarization using Groq API
- React Query for efficient data fetching and state management
- Modern UI with Shadcn components

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- Supabase account
- Groq API key

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env.local` file in the root directory with the following content:
   ```
   # Supabase credentials
   NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key

   # Groq API Key
   NEXT_PUBLIC_GROQ_API_KEY=your-groq-api-key
   ```

### Setting up Supabase

1. Create a new project on [Supabase](https://supabase.com/)
2. Enable Authentication providers (Email and Google)
3. Create the notes table by running the following SQL in the SQL Editor:

```sql
CREATE TABLE IF NOT EXISTS notes (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  user_id UUID NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  is_archived BOOLEAN DEFAULT FALSE,
  tags TEXT[] DEFAULT '{}'::TEXT[],
  
  CONSTRAINT fk_user
    FOREIGN KEY (user_id)
    REFERENCES auth.users (id)
    ON DELETE CASCADE
);

-- Create policies for row security
CREATE POLICY "Users can create their own notes"
  ON notes
  FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can read their own notes"
  ON notes
  FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can update their own notes"
  ON notes
  FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own notes"
  ON notes
  FOR DELETE
  USING (auth.uid() = user_id);

-- Enable RLS
ALTER TABLE notes ENABLE ROW LEVEL SECURITY;
```

### Setting up Groq API

1. Create an account on [Groq Console](https://console.groq.com/)
2. Generate an API key in your account settings
3. Add the API key to your `.env.local` file as `NEXT_PUBLIC_GROQ_API_KEY`

## Development

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

## License

MIT
