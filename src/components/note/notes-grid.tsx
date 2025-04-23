"use client";

import { useState, useCallback } from "react";
import { NoteCard } from "./note-card";
import { NoteDialog } from "./note-dialog";
import { Button } from "@/components/ui/button";
import { useNotes } from "@/lib/hooks/use-notes";
import { Note } from "@/lib/types";
import { Plus } from "lucide-react";

export function NotesGrid() {
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const { data: notes = [], isLoading, error } = useNotes();

  const handleOpenCreateDialog = useCallback(() => {
    setIsCreateDialogOpen(true);
  }, []);

  const handleCloseCreateDialog = useCallback((open: boolean) => {
    setIsCreateDialogOpen(open);
  }, []);

  if (isLoading) {
    return <div className="flex justify-center p-8">
      <div className="animate-pulse text-gray-500">Loading notes...</div>
    </div>;
  }

  if (error) {
    return <div className="p-4 bg-red-50 text-red-500 rounded-md">
      Error loading notes: {error.message}
    </div>;
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Your Notes</h2>
        <Button onClick={handleOpenCreateDialog}>
          <Plus className="mr-2 h-4 w-4" /> New Note
        </Button>
      </div>

      {notes.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 rounded-lg border border-dashed border-gray-300">
          <p className="text-gray-500 mb-4">You don&apos;t have any notes yet.</p>
          <Button onClick={handleOpenCreateDialog}>
            Create your first note
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {notes.map((note: Note) => (
            <NoteCard key={note.id} note={note} />
          ))}
        </div>
      )}

      {isCreateDialogOpen && (
        <NoteDialog
          mode="create"
          open={isCreateDialogOpen}
          onOpenChange={handleCloseCreateDialog}
        />
      )}
    </div>
  );
} 