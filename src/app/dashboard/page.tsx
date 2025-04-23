"use client";

import { useAuth } from "@/lib/auth-context";
import { Button } from "@/components/ui/button";
import { NotesGrid } from "@/components/note/notes-grid";

export default function DashboardPage() {
  const { user, signOut } = useAuth();

  const handleSignOut = async () => {
    await signOut();
  };

  // Get user's name from metadata - from Google auth or email signup
  const userName = user?.user_metadata?.full_name || 
                  user?.user_metadata?.name || 
                  user?.email?.split('@')[0] || 
                  'User';

  return (
    <main className="flex min-h-screen flex-col items-center p-4">
      <div className="w-full max-w-4xl">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">AI Notes</h1>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <div className="font-medium">{userName}</div>
              <div className="text-sm text-gray-500">{user?.email}</div>
            </div>
            <Button variant="outline" onClick={handleSignOut}>
              Sign Out
            </Button>
          </div>
        </div>
        
        <div className="mb-8">
          <NotesGrid />
        </div>
      </div>
    </main>
  );
} 