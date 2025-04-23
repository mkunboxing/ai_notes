"use client";

import { useState, useCallback } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Note } from "@/lib/types";
import { MoreVertical, Edit, Trash, Sparkles } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { NoteDialog } from "./note-dialog";
import { useDeleteNote } from "@/lib/hooks/use-notes";
import { SummarizeDialog } from "./summarize-dialog";

interface NoteCardProps {
  note: Note;
}

export function NoteCard({ note }: NoteCardProps) {
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isSummarizeDialogOpen, setIsSummarizeDialogOpen] = useState(false);
  const deleteNoteMutation = useDeleteNote();

  // Use useCallback to memoize the handlers
  const handleEditOpen = useCallback(() => {
    setIsEditDialogOpen(true);
  }, []);

  const handleEditClose = useCallback((open: boolean) => {
    setIsEditDialogOpen(open);
  }, []);

  const handleSummarizeOpen = useCallback(() => {
    setIsSummarizeDialogOpen(true);
  }, []);

  const handleSummarizeClose = useCallback((open: boolean) => {
    setIsSummarizeDialogOpen(open);
  }, []);

  const handleDelete = useCallback(async () => {
    if (confirm("Are you sure you want to delete this note?")) {
      await deleteNoteMutation.mutateAsync(note.id);
    }
  }, [deleteNoteMutation, note.id]);

  const formattedDate = formatDistanceToNow(new Date(note.updated_at), {
    addSuffix: true,
  });

  return (
    <>
      <Card className="h-full flex flex-col">
        <CardHeader className="pb-2 flex flex-row items-start justify-between space-y-0">
          <CardTitle className="text-lg font-medium">{note.title}</CardTitle>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="h-8 w-8 p-0">
                <span className="sr-only">Open menu</span>
                <MoreVertical className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={handleEditOpen}>
                <Edit className="mr-2 h-4 w-4" />
                Edit
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={handleDelete} className="text-red-600">
                <Trash className="mr-2 h-4 w-4" />
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </CardHeader>
        <CardContent className="flex-grow flex flex-col">
          <p className="text-sm text-gray-500 mb-2">{formattedDate}</p>
          <p className="whitespace-pre-wrap break-words flex-grow">
            {note.content.length > 200
              ? `${note.content.substring(0, 200)}...`
              : note.content}
          </p>
        </CardContent>
        <CardFooter className="pt-2 pb-4">
          <Button 
            variant="outline" 
            size="sm"
            className="w-full flex items-center gap-2"
            onClick={handleSummarizeOpen}
          >
            <Sparkles className="h-4 w-4" />
            AI Summarize
          </Button>
        </CardFooter>
      </Card>

      {isEditDialogOpen && (
        <NoteDialog
          mode="edit"
          open={isEditDialogOpen}
          onOpenChange={handleEditClose}
          defaultValues={note}
        />
      )}

      {isSummarizeDialogOpen && (
        <SummarizeDialog
          open={isSummarizeDialogOpen}
          onOpenChange={handleSummarizeClose}
          note={note}
        />
      )}
    </>
  );
} 